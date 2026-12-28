// Checks that the guides and openapi.json agree with each other:
//   - every reference inside openapi.json resolves, and operation ids are unique
//   - every relative link and anchor in the guides exists
//   - every endpoint a guide names is in openapi.json
//   - every curl body, and every JSON sample under a comment such as
//     <!-- POST /v1/images/generate -->, fits that endpoint's schema
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const api = JSON.parse(readFileSync(join(root, "openapi.json"), "utf8"));
const problems = [];
const say = (where, what) => problems.push(`${where}: ${what}`);

// ---- openapi.json
const at = (ref) => ref.slice(2).split("/").reduce((n, k) => n?.[k.replace(/~1/g, "/").replace(/~0/g, "~")], api);
(function walk(node, where) {
  if (!node || typeof node !== "object") return;
  if (typeof node.$ref === "string" && at(node.$ref) === undefined) say("openapi.json", `${where} points at ${node.$ref}, which does not exist`);
  for (const [k, v] of Object.entries(node)) walk(v, `${where}/${k}`);
})(api, "");
const ops = new Map();
const ids = new Set();
for (const [path, item] of Object.entries(api.paths))
  for (const [method, op] of Object.entries(item)) {
    ops.set(`${method.toUpperCase()} ${path}`, op);
    if (ids.has(op.operationId)) say("openapi.json", `${op.operationId} is used twice`);
    ids.add(op.operationId);
    if (!op.summary) say("openapi.json", `${op.operationId} has no summary`);
  }

/** The operation for "POST /v1/jobs/abc/cancel", whatever the ids are called. */
function find(method, path) {
  const clean = path.replace(/[?#].*$/, "").replace(/\/$/, "");
  for (const [key, op] of ops) {
    const [m, p] = key.split(" ");
    if (m === method && new RegExp(`^${p.replace(/\{[^}]+\}/g, "[^/]+")}$`).test(clean)) return op;
  }
}

// ---- samples
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
ajv.addSchema({ $id: "api", components: api.components });
const absolute = (schema) => JSON.parse(JSON.stringify(schema).replaceAll('"#/components', '"api#/components'));
function fits(where, schema, value) {
  const check = ajv.compile(absolute(schema));
  if (!check(value)) say(where, `the sample does not fit: ${ajv.errorsText(check.errors)}`);
  // The API ignores or refuses unknown fields, so a misspelt one is a mistake here.
  const named = schema.$ref ? at(schema.$ref) : schema;
  if (named?.properties && !named.additionalProperties)
    for (const key of Object.keys(value)) if (!(key in named.properties)) say(where, `"${key}" is not a field of this request`);
}
const slug = (h) => h.trim().toLowerCase().replace(/[`*]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");
const text = (f) => readFileSync(f, "utf8");
const anchors = (f) => new Set([...text(f).replace(/```[\s\S]*?```/g, "").matchAll(/^#+ (.+)$/gm)].map((m) => slug(m[1])));

const files = [join(root, "README.md"), join(root, "CONTRIBUTING.md"), ...readdirSync(join(root, "guides")).map((f) => join(root, "guides", f))];
let samples = 0;
for (const file of files) {
  const name = relative(root, file);
  const body = text(file);
  if (/[\u2013\u2014]/.test(body)) say(name, "has a long dash");
  for (const [, link] of body.replace(/```[\s\S]*?```/g, "").matchAll(/\]\(([^)]+)\)/g)) {
    if (/^(https?:|mailto:)/.test(link)) continue;
    const [path, anchor] = link.split("#");
    const target = path ? resolve(dirname(file), path) : file;
    if (!existsSync(target)) say(name, `links to ${link}, which does not exist`);
    else if (anchor && !anchors(target).has(anchor)) say(name, `links to ${link}, but that heading does not exist`);
  }
  for (const [, method, path] of body.matchAll(/\b(GET|POST|PUT|PATCH|DELETE) (\/v1\/[^\s`"')|<]*)/g))
    if (!find(method, path)) say(name, `${method} ${path} is not in openapi.json`);
  for (const [, block] of body.matchAll(/```bash\n([\s\S]*?)```/g)) {
    const url = /https:\/\/api\.corent\.tech(\/v1\/[^\s"']*)/.exec(block)?.[1];
    if (!url) continue;
    const data = /-d '([\s\S]*?)'/.exec(block)?.[1];
    const op = find(data || /-F /.test(block) ? "POST" : "GET", url);
    if (!op) { say(name, `no such endpoint: ${url}`); continue; }
    if (data) { samples++; fits(`${name} ${url}`, op.requestBody.content["application/json"].schema, JSON.parse(data)); }
  }
  for (const [, status, method, path, json] of body.matchAll(/<!-- (?:(\d{3}) )?(GET|POST) (\S+) -->\n```json\n([\s\S]*?)```/g)) {
    const op = find(method, path);
    const schema = status ? op?.responses[status]?.content["application/json"].schema : op?.requestBody?.content["application/json"].schema;
    if (!schema) { say(name, `nothing to check ${method} ${path} against`); continue; }
    samples++;
    fits(`${name} ${method} ${path}`, schema, JSON.parse(json.replaceAll('"https://..."', '"https://example.com/file"')));
  }
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${ops.size} endpoints, ${files.length} pages and ${samples} samples agree.`);
