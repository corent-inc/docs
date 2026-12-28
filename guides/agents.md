# Agents

## Connect an assistant

The Corent connector gives Claude, ChatGPT, Cursor, Codex and other assistants tools for images, video, voice and text. Address: `https://mcp.corent.tech/mcp`.

```bash
claude mcp add --transport http corent https://mcp.corent.tech/mcp
```

Setup for each app, and the full tool list: [corent-mcp](https://github.com/corent-inc/corent-mcp).

## Teach a coding agent the API

[Corent skills](https://github.com/corent-inc/skills) teach Claude Code, Cursor and Codex to write code that uses Corent, and to make reels, storyboards and ads step by step.

Or point the agent at a file:

- [`openapi.json`](../openapi.json): every endpoint and field
- [corent.tech/llms.txt](https://corent.tech/llms.txt): the reference as plain text

## Keep an agent's spending small

- Give it its own key with a price limit per request and a daily limit.
- Tell it to send `max_cost_cents` on every paid call.
- Have it show you the plan and the price before a video or a film. `POST /v1/intent` and `POST /v1/films/plan` are free.

What an assistant can and cannot do with your key: [corent.tech/docs/agents/safety](https://corent.tech/docs/agents/safety).
