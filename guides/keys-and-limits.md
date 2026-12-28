# Keys and limits

## Limit a key

A new key can do everything. In the [dashboard](https://corent.tech/dashboard/api-keys) you can limit it to certain models or kinds of work, set the most one request may cost, set a daily spending limit, and lower its rate limits. Give each app its own key, so you can turn one off without touching the others.

A key's own price limit is a ceiling. `max_cost_cents` on a request can lower it and never raise it.

To manage keys from code, use a management key:

```bash
curl https://api.corent.tech/v1/account/api-keys \
  -H "Authorization: Bearer $CORENT_MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "my-app", "default_max_cost_cents": 100}'
```

An ordinary key cannot create keys or raise its own limits, so a leaked one cannot either.

## Keep data in the US and Europe

Set `"data_region": "us_europe"` on a key and its requests only go to companies and machines in the US, the UK, the EU or EEA, or Switzerland. Few models qualify today, mostly for text. A request that none of them can do is refused before anything is charged. Who receives what: [corent.tech/security](https://corent.tech/security).

## Rate limits

A new key starts at 300 requests a minute and 300 jobs at the same time. You can raise both in the dashboard. An account can send 3,000 requests a minute across all its keys. Each item of a batch counts as one request.

Over a limit you get `429` with a `Retry-After` header. Wait that many seconds and send the request again.

Current numbers for open models are in [`GET /v1/facts`](https://api.corent.tech/v1/facts).
