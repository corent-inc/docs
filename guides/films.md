# Films

Describe a film in one sentence. Corent writes the script, makes the characters once, shoots every scene with them speaking their lines, checks the result and joins it into one video with sound.

## 1. Plan it, free

```bash
curl https://api.corent.tech/v1/films/plan \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"brief": "a baker finds a treasure map in a bag of flour", "duration_s": 30}'
```

The answer has a `plan_id`, the title, the characters, every scene with its dialogue, and `estimated_cost_cents`. The plan is kept for 24 hours. `duration_s` is 10 to 120, `resolution` is `720p` or `1080p`, and `aspect_ratio` is `16:9`, `9:16` or `1:1`.

## 2. Make it

<!-- POST /v1/films -->
```json
{ "plan_id": "<plan_id from step 1>", "max_cost_cents": 1600 }
```

Send that to `POST /v1/films`. `max_cost_cents` is required. The film is refused if its estimate is higher, and the charge never goes above it.

## 3. Wait for it

Read `GET /v1/films/{film_id}` about once a minute. The stages are `queued`, `writing`, `casting`, `shooting`, `checking`, `editing`, then `completed`, `failed` or `cancelled`. The finished film is in `video_url`. A 50 second film takes about 15 to 30 minutes.

`GET /v1/films/{film_id}/stream` sends each change as it happens, and `webhook_url` on the request calls you when it ends.

To stop one, `POST /v1/films/{film_id}/cancel`. You pay for what was already made for it, never more than the estimate.
