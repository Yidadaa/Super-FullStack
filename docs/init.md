# Project Init

Execute steps 1-4 sequentially. For each step, fetch the linked doc, prompt user to choose, then configure accordingly.

1. **Deployment** — Fetch https://nitro.build/deploy → ask user to pick a target → configure
2. **Database** — Fetch https://orm.drizzle.team/docs/get-started → ask user to pick a DB → configure Drizzle
3. **Auth** — Fetch https://www.better-auth.com/llms.txt → ask user to pick features → configure Better Auth
4. **Env** — Update `src/env.ts` with all required env vars from steps 1-3