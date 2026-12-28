# Corent documentation

[Corent](https://corent.tech) is one API for every AI model: 1000+ models from 50+ labs for image, video, voice and text, on one key. This repository holds the guides and the OpenAPI file for that API. The website version is at [corent.tech/docs](https://corent.tech/docs).

## Your first image

Create a key at [corent.tech/dashboard/api-keys](https://corent.tech/dashboard/api-keys), then:

```bash
export CORENT_API_KEY="co_live_..."

curl https://api.corent.tech/v1/images/generate \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "a lighthouse at dusk", "max_cost_cents": 20}'
```

The answer has the picture in `images[0].url` and what it cost in `meta.cost_cents`. `max_cost_cents` is the most the call may cost: if nothing can do it for that, it is refused and nothing is charged.

## Guides

| | |
|---|---|
| [Quick start](guides/quickstart.md) | A key, a first call, and a kit for your language |
| [Price and quality](guides/price-and-quality.md) | The two settings on every paid call, and how to read a receipt |
| [Images](guides/images.md) | Text to image, references, exact sizes, and changing a picture you have |
| [Videos](guides/videos.md) | Clips, first and last frame, references, edits and longer scenes |
| [Films](guides/films.md) | One sentence to a finished film with characters and sound |
| [Speech](guides/speech.md) | Text to spoken audio |
| [Chat](guides/chat.md) | Language models through the OpenAI client |
| [Jobs and webhooks](guides/jobs-and-webhooks.md) | Poll, stream, get called back, and check the signature |
| [Batches](guides/batches.md) | Up to 50 at once |
| [Open models](guides/open-models.md) | Run open models and file tools by id |
| [Models](guides/models.md) | See what you can name, and what each one can do |
| [Your own users](guides/your-users.md) | Give each of your users an exact bill |
| [Keys and limits](guides/keys-and-limits.md) | Limit a key, and stay inside the rate limits |
| [Errors](guides/errors.md) | What went wrong and what to do |
| [Agents](guides/agents.md) | Claude, ChatGPT, Cursor and Codex |

## OpenAPI

[`openapi.json`](openapi.json) describes every public endpoint in OpenAPI 3.1. Use it to generate a client, load it into Postman or Bruno, or give it to a coding assistant.

```bash
npx @redocly/cli preview-docs openapi.json
```

For Python and JavaScript, use the ready kits instead: [corent-python](https://github.com/corent-inc/corent-python) and [corent-js](https://github.com/corent-inc/corent-js).

## Found a mistake?

Open an issue or send a change. [CONTRIBUTING.md](CONTRIBUTING.md) says how to check it first. For your account or a charge, email [support@corent.tech](mailto:support@corent.tech).

MIT licensed. See [LICENSE](LICENSE).
