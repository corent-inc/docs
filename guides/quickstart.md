# Quick start

1. Create an account and add credit at [corent.tech](https://corent.tech).
2. Create a key at [corent.tech/dashboard/api-keys](https://corent.tech/dashboard/api-keys).
3. Keep it on your server. Anyone who has the key can spend your credit, so never put it in a web page or an app.

```bash
export CORENT_API_KEY="co_live_..."
```

## With curl

```bash
curl https://api.corent.tech/v1/images/generate \
  -H "Authorization: Bearer $CORENT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "a lighthouse at dusk", "aspect_ratio": "16:9", "max_cost_cents": 20}'
```

<!-- 200 POST /v1/images/generate -->
```json
{
  "id": "7d0c2c1e-3f5b-4c0e-9d53-0a4b2f7e1c11",
  "status": "completed",
  "images": [{ "url": "https://...", "width": 1344, "height": 768 }],
  "meta": { "model": "image-routed", "cost_cents": 8, "duration_ms": 9120, "quality": "default" }
}
```

A slow picture answers `202` with a job id instead. [Jobs and webhooks](jobs-and-webhooks.md) shows how to read it. The kits do that for you.

## With Python

```bash
pip install corent
```

```python
import os

from corent import Corent

client = Corent(os.environ["CORENT_API_KEY"])
image = client.images.generate("a lighthouse at dusk", aspect_ratio="16:9", max_cost_cents=20)
print(image.url, image.cost_cents)
```

## With JavaScript

```bash
npm install corent-sdk
```

```js
import { Corent } from "corent-sdk";

const client = new Corent(process.env.CORENT_API_KEY);
const image = await client.images.generate("a lighthouse at dusk", { aspectRatio: "16:9", maxCostCents: 20 });
console.log(image.url, image.costCents);
```

Next: [price and quality](price-and-quality.md), then [videos](videos.md).
