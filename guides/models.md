# Models

```bash
curl https://api.corent.tech/v1/models
```

No key needed. Each row has the `model` name to send, its `kind` (`image`, `video`, `speech` or `text`), its `maker`, `price_cents` with a `price_unit`, a `quality` score from 0 to 10, and `status`. Only a model that is `live` can be named right now.

Build a picker from these fields and not from the name:

| Field | Meaning |
|---|---|
| `supports_reference_images`, `max_reference_images` | Pictures to keep a subject the same, and how many |
| `supports_reference_videos`, `supports_reference_audio` | Clips and sounds as references |
| `supports_video_edit`, `supports_video_extend` | Change or continue a clip |
| `supports_first_last_frame`, `supports_last_frame` | Go from picture A to picture B, and give back the final frame |
| `has_audio` | Makes sound |
| `resolutions`, `aspect_ratios`, `default_duration_s` | What a clip can look like |
| `context_length`, `supports_tools` | For text. `null` means it is not known |

This prints the live video models and their prices:

```bash
curl -s https://api.corent.tech/v1/models | jq -r '.models[] | select(.kind == "video" and .status == "live") | "\(.model)  \(.price_cents)c \(.price_unit)"'
```

Open models have [their own list](open-models.md).
