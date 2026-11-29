# schoolbot

## Privacy: this repo is public

Issues, PRs, commit messages and committed code are publicly indexed. Never put real personal data in them; use placeholders. See `docs/agents/issue-tracker.md` for the substitution list. Real values live only in secrets, deployed config and git-ignored `testdata/`.

## AI SDK

- For `ai` / `@ai-sdk/anthropic` APIs, read the version-matched docs in `worker/node_modules/ai/docs/` and `worker/node_modules/@ai-sdk/anthropic/docs/`, and the bundled `src/` in each, not memory.
- "AI Gateway" in this repo means **Cloudflare** AI Gateway, never Vercel's (ADR 0012). The `ai` package's bundled `ai-sdk` skill is denied in `pnpm-workspace.yaml` because it steers towards Vercel's gateway and `ToolLoopAgent` (contradicts ADR 0003).

## Agent skills

### Issue tracker

GitHub Issues on `leondore/schoolbot` via the `gh` CLI, with a no-personal-data rule. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
