# Jobs and webhooks

Videos, films, batches and slow images run in the background. You get an id at once and the result later. Pick one of three ways to get it.

## Poll

```bash
curl https://api.corent.tech/v1/jobs/$JOB_ID -H "Authorization: Bearer $CORENT_API_KEY"
```

Every few seconds is enough. `status` ends as `completed`, `failed` or `cancelled`.

<!-- 200 GET /v1/jobs/{job_id} -->
```json
{
  "id": "2b1f7f7a-6d0e-4a55-8a0c-6f2f1f1f6f10",
  "status": "completed",
  "videos": [{ "url": "https://...", "width": 1280, "height": 720, "duration_s": 5, "resolution": "720p" }],
  "meta": { "model": "video-routed", "cost_cents": 65, "duration_ms": 109890 }
}
```

A failed job has `error`, a short code, and often `error_message`, a plain sentence.

## Stream

```bash
curl -N https://api.corent.tech/v1/jobs/$JOB_ID/stream -H "Authorization: Bearer $CORENT_API_KEY"
```

Server-sent events named `queued`, `processing`, `completed`, `failed` or `cancelled`. `processing` has `progress_percent` when it is known.

## Get called back

Add `webhook_url` to any image, video, film or batch request. When the work ends, Corent sends a `POST` to it with the same body as reading the job.

Always send a `webhook_secret` too. Without one the delivery is not signed and you cannot tell who sent it.

<!-- POST /v1/videos/generate -->
```json
{
  "prompt": "aerial shot over a pine forest at sunrise",
  "max_cost_cents": 150,
  "webhook_url": "https://example.com/corent-webhook",
  "webhook_secret": "a long random secret"
}
```

The signature is in the `X-Corent-Signature` header: `t=<unix seconds>,v1=<hex>`. `v1` is the HMAC-SHA256 of `<t>.<body>` with your secret. Use the body exactly as it arrived, before you parse it.

```python
import hashlib, hmac, time

def is_from_corent(body: bytes, header: str, secret: str) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    stamp, received = parts.get("t", ""), parts.get("v1", "")
    if not stamp.isdecimal() or abs(time.time() - int(stamp)) > 300:
        return False
    expected = hmac.new(secret.encode(), stamp.encode() + b"." + body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, received)
```

- Answer with any `2xx` within 10 seconds and do the slow work after.
- There are up to three attempts, a few seconds apart. The same result can arrive twice, so use the `id` to handle it once.
- `GET /v1/jobs/{id}/webhook_deliveries` shows every attempt.
- If all three fail, read the job. The result is still there.

## Stop a job

`POST /v1/jobs/{id}/cancel`. A job that has not started is free. A video that already started is charged, never more than was held for it.
