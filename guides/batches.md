# Batches

Send up to 50 images or clips in one call.

```bash
curl https://api.corent.tech/v1/images/generate/batch \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items": [
        {"prompt": "a red bicycle", "max_cost_cents": 20},
        {"prompt": "a blue bicycle", "max_cost_cents": 20}
      ]}'
```

<!-- 202 POST /v1/images/generate/batch -->
```json
{ "batch_id": "b0a7c1de-1111-4a55-8a0c-6f2f1f1f6f10", "job_ids": ["...", "..."] }
```

`GET /v1/batches/{batch_id}` says how many are done, failed and still going. Read each result with `GET /v1/jobs/{id}`.

- `POST /v1/videos/generate/batch` does the same for clips.
- Every item is charged like a single request. There is no batch discount.
- `max_cost_cents` goes on each item. An item that cannot fit fails on its own and the others continue.
- Image items take `prompt`, `style`, `quality`, `aspect_ratio`, `max_cost_cents` and `customer_id`. To name an exact image model, send single requests. Video items also take `model`, `duration_s`, `resolution`, `audio`, `seed` and the picture and reference fields.
- A `webhook_url` on the batch is called once per item.
