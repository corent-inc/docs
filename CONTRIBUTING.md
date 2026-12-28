# Contributing

Bug reports, fixes and small improvements to the Corent guides are welcome.

- **Something is broken:** open an issue with the version, what you ran, and what happened. Remove your API key first.
- **A bigger change:** open an issue before you write it, so we can agree on the shape.
- **Your account, a charge or a job:** email [support@corent.tech](mailto:support@corent.tech) instead. Issues are public.
- **A security problem:** follow [SECURITY.md](SECURITY.md).

## Set up

You need Node 20 or newer.

```bash
npm ci
npm run check
```

The check reads every guide and makes sure its links work and its samples fit [`openapi.json`](openapi.json). It calls nothing and costs nothing.

`openapi.json` describes the live API. If the API itself looks wrong, open an issue instead of changing the file.

Write short sentences in plain words. Put `max_cost_cents` on every sample that costs money.

By sending a change you agree that it is licensed under the license in this repository.
