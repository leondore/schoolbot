# Claude calls go through Cloudflare AI Gateway with logging off

Every Claude call goes through a Cloudflare AI Gateway rather than straight to the Anthropic API, so the agent's usage (requests, tokens, cost, errors) is visible in the same Cloudflare dashboard as the rest of the system (ADR 0001). Gateway logging is disabled, because prompts carry Messages and photos of the Children that we don't want stored by a third party, and every request also sends `cf-aig-collect-log: false`, so a gateway setting flipped by mistake still can't start storing them.

## Consequences

- The gateway can't show a request or response body, so prompts and model output are debugged locally: tests capture the request through a custom `fetch`, and the eval report shows what the model returned.
- "AI Gateway" here always means Cloudflare's. The AI SDK documents a Vercel product with the same name, which this project doesn't use.
