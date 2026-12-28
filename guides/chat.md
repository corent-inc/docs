# Chat

`POST /v1/chat/completions` has the OpenAI shape, so the OpenAI client works. Change the address and the key.

```python
import os
from openai import OpenAI

client = OpenAI(base_url="https://api.corent.tech/v1", api_key=os.environ["CORENT_API_KEY"])

answer = client.chat.completions.create(
    model="corent",
    messages=[{"role": "user", "content": "Name three uses for a paperclip."}],
    max_tokens=200,
    extra_body={"max_cost_cents": 10},
)
print(answer.choices[0].message.content)
print(answer.corent["cost_cents"])
```

```js
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://api.corent.tech/v1", apiKey: process.env.CORENT_API_KEY });

const answer = await client.chat.completions.create({
  model: "corent",
  messages: [{ role: "user", content: "Name three uses for a paperclip." }],
  max_tokens: 200,
  max_cost_cents: 10,
});
console.log(answer.choices[0].message.content, answer.corent.cost_cents);
```

- `"model": "corent"` lets Corent pick. Or name one, such as `corent-claude-sonnet-5` or `corent-gpt-5.5`. [`GET /v1/models`](models.md) has the list. It is not in the OpenAI list format, so read it directly and not with `client.models.list()`.
- `stream`, `tools`, `tool_choice` and `response_format` work as in the OpenAI API.
- Always set `max_tokens`. The price limit is worked out on it.
- A reply costs at least 3 cents.
- Errors have Corent's own shape, so the OpenAI client raises its general error for that status. See [errors](errors.md).
- Send an `Idempotency-Key` to make a retry safe. For 24 hours the same request with the same key returns the first answer. A streamed answer is not kept, so there a used key gets a `409`. Neither is charged again.
