# Speech

```bash
curl https://api.corent.tech/v1/audio/speech \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text": "Welcome to Corent.", "max_cost_cents": 20}'
```

The file is in `audio_url`. Text can be up to 5,000 characters. Speech is charged per started block of 1,000 characters, so send a whole script in one call.

| Field | |
|---|---|
| `voice_id` | From `GET /v1/voices`. Leave it out for the default narrator |
| `language` | Such as `en` or `pt-BR` |
| `speed` | 1.0 is a natural pace |
| `stability` | 0 to 1. Low is more expressive, high is steadier |
| `similarity` | 0 to 1. How closely to keep the voice's character |
| `style` | 0 to 1. More expression |
| `output_format` | `mp3`, `wav` or `pcm` |

Plus `quality`, `max_cost_cents` and `model` from [price and quality](price-and-quality.md).
