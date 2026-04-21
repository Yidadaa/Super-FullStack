# Project Init

> **Primary reference**: Always follow `docs/skills/guideline.md` for dev workflow, testing strategy, and planning conventions.

Run steps 1–5 in order. For steps 1–3: fetch the linked doc, ask user to choose with interactive input, then configure.

1. **Deploy** — Fetch https://nitro.build/deploy → user picks target → configure preset
2. **DB** — Fetch https://orm.drizzle.team/docs/get-started → user picks DB → configure Drizzle
3. **Auth** — Fetch https://www.better-auth.com/llms.txt → user picks features → configure Better Auth
4. **Env** — Collect all env vars from steps 1–3 → update `src/env.ts`
5. **Finalize** — Add `docs/skills/*.md` refs + TDD/BDD workflow to coding guideline (AGENTS.md etc.) → commit all
