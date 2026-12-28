# Open models

Run open models and file tools by id, without setting up a server. The list needs no key:

```bash
curl https://api.corent.tech/v1/open/public-models
```

## Run one

```bash
curl "https://api.corent.tech/v1/open/invocations?wait=55" \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: hello-001" \
  -d '{"model": "corent/open/qwen-qwen3-1.7b-64739e94", "input": {"prompt": "Say hello in one sentence."}, "max_cost_cents": 20}'
```

- `max_cost_cents` and `Idempotency-Key` are required.
- `wait` holds the call open for the result, up to 55 seconds. `200` means finished. `202` means still working: send the same call again with the same key. That never runs or charges it twice.
- The request waits in line for a free machine, then runs once. Nothing is charged while it waits, and a failed run costs nothing.
- `state` ends as `completed`, `failed`, `cancelled`, `blocked` or `expired`.
- Files are in `output.artifacts`. Their links expire, so read the run again for fresh ones.

| | |
|---|---|
| `GET /v1/open/invocations/{id}` | Read it |
| `POST /v1/open/invocations/{id}/stop` | Stop it |
| `GET /v1/open/invocations/{id}/receipt` | What was allowed, held, charged and returned |

## File tools

Tools take the `id` of an [upload](images.md#upload-a-file), not a link:

<!-- POST /v1/open/invocations -->
```json
{
  "model": "corent/tool/auto-editor",
  "input": { "operation": "remove-silence", "audio": "UPLOAD_ID" },
  "max_cost_cents": 20
}
```

Speech to text also needs `"rights_confirmed": true` in `input`. It confirms you have the right to process the file, including any consent needed from the people in it.

More: [corent.tech/docs/open-models](https://corent.tech/docs/open-models).
