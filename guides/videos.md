# Videos

`POST /v1/videos/generate` answers with a job. A clip usually takes 1 to 5 minutes.

```bash
curl https://api.corent.tech/v1/videos/generate \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "aerial shot over a pine forest at sunrise", "duration_s": 5, "aspect_ratio": "16:9", "max_cost_cents": 150}'
```

<!-- 202 POST /v1/videos/generate -->
```json
{ "id": "2b1f7f7a-6d0e-4a55-8a0c-6f2f1f1f6f10", "status": "processing", "meta": { "model": "video-routed" } }
```

Then read `GET /v1/jobs/{id}` every few seconds until `status` is `completed`. The clip is in `videos[0].url`. See [jobs and webhooks](jobs-and-webhooks.md) for streaming and call backs.

| Field | |
|---|---|
| `prompt` | Required |
| `duration_s` | Seconds. Longer clips cost more |
| `resolution` | `720p` (default), `1080p`, `4k`. Higher costs more |
| `aspect_ratio` | `16:9`, `9:16`, `1:1`, or `adaptive` to follow the input |
| `audio` | `true` uses only models that make sound |
| `camera` | `static`, `pan_left`, `pan_right`, `zoom_in`, `zoom_out`, `orbit_left`, `orbit_right`, `tilt_up`, `tilt_down` |
| `image_url` | The first frame |
| `end_image_url` | The last frame |
| `return_last_frame` | Also give back the final frame as a picture |
| `negative_prompt`, `seed`, `fps`, `output_format`, `enhance_prompt` | As on images, where the model supports it. `output_format` is `mp4` or `mov` |

## Bring a picture to life

<!-- POST /v1/videos/generate -->
```json
{
  "prompt": "slow push in, waves rolling",
  "image_url": "https://example.com/lighthouse.png",
  "duration_s": 5,
  "max_cost_cents": 150
}
```

Leave out `aspect_ratio`: the clip keeps the picture's shape.

## Keep a character across clips

`corent-seedance-2.5` and `corent-seedance-2.6` take pictures, clips and sounds as references. Name them in the prompt in the order you send them.

<!-- POST /v1/videos/generate -->
```json
{
  "model": "corent-seedance-2.5",
  "prompt": "@Image 1 walks along a rainy neon street and smiles at the camera",
  "reference_image_urls": ["https://example.com/character.png"],
  "duration_s": 5,
  "max_cost_cents": 200
}
```

- References cannot be mixed with `image_url` or `end_image_url`.
- Photos of real people are refused. Characters made with Corent are accepted, so make the person first. A real person who has been verified works as `asset://<asset id>`; email [support@corent.tech](mailto:support@corent.tech) to get someone verified.

## Change or continue a clip

<!-- POST /v1/videos/generate -->
```json
{
  "model": "corent-seedance-2.5",
  "task": "edit",
  "prompt": "replace the fox in @Video 1 with a grey wolf",
  "reference_video_urls": ["https://example.com/fox.mp4"],
  "max_cost_cents": 300
}
```

- `"task": "edit"` keeps the length of the clip, so leave out `duration_s`. The prompt must say add, remove, replace or change.
- `"task": "extend"` continues the clip and gives you the whole thing back. The prompt must say continue or extend.
- The clip you send counts towards the price.

## Longer scenes

Ask for `"return_last_frame": true`. The finished job has `videos[0].last_frame_url`. Send it as the next clip's `image_url` and the action continues without a cut.

For several characters, dialogue, or more than about 30 seconds, make a [film](films.md).
