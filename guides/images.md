# Images

`POST /v1/images/generate`

```bash
curl https://api.corent.tech/v1/images/generate \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "a minimalist workspace, natural light", "aspect_ratio": "3:2", "max_cost_cents": 20}'
```

| Field | |
|---|---|
| `prompt` | Required |
| `aspect_ratio` | `1:1` (default), `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |
| `width`, `height` | Exact pixels, 256 to 4096. Send both or neither |
| `style` | `photorealistic`, `artistic`, `anime`, `logo`, `text_focused`, `cinematic` |
| `n` | 1 to 10. Each image is charged |
| `seed` | The same seed, prompt and model give the same image, where the model supports it |
| `negative_prompt` | What must not appear |
| `output_format` | `png`, `jpeg` or `webp` |
| `transparent` | A transparent background, always png |
| `enhance_prompt` | `false` sends your words exactly as written |
| `async` | `true` answers at once with a job id |

Plus `quality`, `max_cost_cents` and `model` from [price and quality](price-and-quality.md).

## Keep a person or product the same

Send 1 to 16 public pictures in `reference_image_urls` and describe the new scene. How many a model takes is in `max_reference_images` on `GET /v1/models`.

<!-- POST /v1/images/generate -->
```json
{
  "prompt": "the same bottle on a beach towel, morning light",
  "reference_image_urls": ["https://example.com/bottle.png"],
  "max_cost_cents": 30
}
```

To start from one picture and move away from it, use `source_image_url` with `strength` instead: 0 keeps it, 1 ignores it.

## Change a picture you have

| | |
|---|---|
| `POST /v1/images/upscale` | Bigger and sharper |
| `POST /v1/images/remove-background` | Cuts the subject out onto a transparent background. The subject may be re-rendered, very close but not a copy |
| `POST /v1/images/edit` | Repaints only the white part of a mask. Everything under the black part keeps its pixels |

<!-- POST /v1/images/edit -->
```json
{
  "image_url": "https://example.com/portrait.png",
  "mask_url": "https://example.com/mask.png",
  "prompt": "a red cap",
  "max_cost_cents": 20
}
```

No public address for your file? [Upload it](#upload-a-file) first.

## Upload a file

```bash
curl https://api.corent.tech/v1/uploads \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -F "file=@product.png"
```

The `url` in the answer works anywhere a picture, clip or sound is asked for. Uploads are free, private, and up to 25 MB. The link opens for 24 hours, and your account can keep sending it to Corent after that.
