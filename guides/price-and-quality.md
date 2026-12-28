# Price and quality

You describe what you want and Corent picks the model. Two settings change that, and both work on images, videos, speech and chat.

| Field | What it does |
|---|---|
| `max_cost_cents` | The most this request may cost. If nothing can do it for that, the request is refused before anything runs, and the charge never goes above it |
| `quality` | Send `"best"` for the top model for the job. It costs more. Leave it out and Corent picks a model that does the job well at a lower price |

<!-- POST /v1/images/generate -->
```json
{ "prompt": "a product shot of a watch", "quality": "best", "max_cost_cents": 30 }
```

Send `quality` when someone asks for the best. Send `max_cost_cents` always: it is the simplest way to make sure a mistake stays small.

## Name one model

Pass `model` with a name from [`GET /v1/models`](models.md). It is never replaced by another: if it cannot do the job, the request fails. `quality` does nothing on a named model, and `max_cost_cents` still applies.

You can also say it in the prompt for images, video and speech: "use seedance 2.5: a fox running in snow". Corent takes the instruction out before it renders. Chat does not do this, because people talk about models in chats.

## See the price first

- [`GET /v1/models`](https://api.corent.tech/v1/models) lists a price for every model. No key needed.
- `POST /v1/intent` and `POST /v1/films/plan` say what something would cost without making it. Both are free.
- For one exact request, send it with `"max_cost_cents": 1`. It is refused, and the answer names the price.

## Read the receipt

Every result carries the exact charge:

```json
"meta": { "model": "image-routed", "cost_cents": 8, "quality": "default", "hint": "Made with Corent's default. Add \"quality\": \"best\" for top quality." }
```

`GET /v1/requests` lists every receipt, and `GET /v1/account/balance` says what is left. `available_cents` is what a new request can spend; `held_cents` is set aside for work still running.

`meta.unsupported_options` lists anything you asked for that the model could not do, so an ignored setting never looks like it worked.

Current prices: [corent.tech/pricing](https://corent.tech/pricing).
