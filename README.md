# TKEN Cloudflare Worker AI Proxy

Cloudflare Worker-style OpenAI-compatible proxy template for one upstream API base URL.

Default upstream API base:

```text
https://www.tken.shop/v1
```

Get an API key:

```text
https://www.tken.shop/?utm_source=github&utm_medium=readme&utm_campaign=tken_cloudflare_worker_ai_proxy
```

## Quick Start

```bash
npm install
npm run check
```

Deploy to Cloudflare Workers after setting secrets in your Cloudflare account.

## Routes

| Route | Purpose |
| --- | --- |
| `/health` | Worker health check |
| `/v1/models` | OpenAI-compatible model list |
| `/v1/chat/completions` | OpenAI-compatible chat proxy |

## Environment

```env
TKEN_API_KEY=your_tken_api_key
TKEN_BASE_URL=https://www.tken.shop/v1
LOCAL_API_KEY=local-dev-key
LOW_COST_MODEL=free-model
PREMIUM_MODEL=premium-gpt
DEMO_MODE=true
```

## Disclosure

This project is TKEN-related tooling. It is not affiliated with Cloudflare, OpenAI, Anthropic, ChatGPT, Claude, Codex, or OpenClaw.
