# Errors

Every error has the same shape:

<!-- 400 POST /v1/images/generate -->
```json
{
  "error": { "code": "insufficient_balance", "message": "...", "type": "invalid_request_error" },
  "detail": "..."
}
```

Use `error.code` in your program and show `error.message` to a person. `detail` is the same sentence. For a `422` it can be a list of the fields that did not fit.

| Status | What happened | What to do |
|---|---|---|
| 400 | Something in the request is wrong, or nothing fits under `max_cost_cents` | Read the message. Nothing ran |
| 401 | The key is missing, mistyped or turned off | Send `Authorization: Bearer co_live_...` |
| 402 | Not enough balance | Add credit. `available_cents` is what counts |
| 403 | The key is limited to other models or work | Change the key or use another |
| 404 | No job, batch or model has that name | Check `GET /v1/models` |
| 409 | The `Idempotency-Key` was already used | Use a new key for a new request |
| 422 | A field did not validate, or the prompt is not allowed | Fix the field or the prompt |
| 429 | Too many requests, or a limit was reached | Wait the seconds in `Retry-After` |
| 502, 503 | A model failed, or nothing can do this right now | Wait a little and try again |

## Retry without paying twice

Send an `Idempotency-Key` with every paid request: any unique text, new for each piece of work. If the connection drops, send the same request with the same key. You get the first job back and not a second one.

A streamed chat answer is not kept, so there a used key gets a `409` instead. It is not charged again.

The Python and JavaScript kits add keys and retry for you.
