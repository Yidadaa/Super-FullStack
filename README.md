# TanStack Full-Stack Starter

**Agent-first** full-stack TypeScript starter. Clone it, point your AI agent at `docs/init.md`, and talk your way to a production app.

No manual configuration. No boilerplate copy-paste. You describe what you want — the agent builds it.

## Why Agent First?

Traditional starters make you choose upfront: pick a database, wire up auth, configure deployment — all before writing a single line of business logic. That's backwards in the age of AI.

This starter flips the model:

1. **Ship the skeleton** — routing, API layer, UI primitives, type safety, and code quality are pre-wired and ready
2. **Let the agent handle setup** — `docs/init.md` is a structured playbook that any AI coding agent can follow to configure deployment, database, and auth interactively
3. **You make decisions, the agent writes code** — pick Postgres or SQLite, Cloudflare or Vercel, email/password or OAuth — the agent fetches the docs, asks your preference, and configures everything

The result: you go from `git clone` to a fully configured, deployable full-stack app in one conversation.

## Get Started — Talk to Your Agent

```bash
git clone <repo-url> my-app && cd my-app
pnpm install
```

Then open your AI-powered editor (Cursor, Windsurf, Claude Code, Copilot, OpenCode, etc.) and say:

```
Read docs/init.md and walk me through the project setup.
```

That's it. The agent takes over from here.

### What Happens Next

The agent reads [`docs/init.md`](docs/init.md) — a 4-step sequential playbook:

| Step | Agent Action | You Decide |
|------|-------------|------------|
| **1. Deployment** | Fetches [nitro.build/deploy](https://nitro.build/deploy) | Cloudflare Pages, Vercel, Netlify, AWS Lambda, Node, Bun, Deno, … |
| **2. Database** | Fetches [Drizzle docs](https://orm.drizzle.team/docs/get-started) | PostgreSQL, MySQL, SQLite, Turso, Neon, PlanetScale, … |
| **3. Auth** | Fetches [Better Auth llms.txt](https://www.better-auth.com/llms.txt) | Email/password, OAuth, magic link, 2FA, sessions, … |
| **4. Env** | Consolidates all env vars into `src/env.ts` | — |

Each step: the agent fetches live documentation, presents your options, and configures the project based on your choice. Fully interactive, zero guesswork.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [TanStack Start](https://tanstack.com/start) — React 19, file-based routing, SSR |
| API | [tRPC v11](https://trpc.io) — end-to-end type-safe, SuperJSON |
| Server | [Nitro](https://nitro.build) — universal deployment to any platform |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (50+ components) |
| Validation | [Zod v4](https://zod.dev) |
| Env Safety | [@t3-oss/env-core](https://env.t3.gg) — runtime-validated, type-safe env vars |
| Code Quality | [Biome](https://biomejs.dev) (lint + format + imports) · Husky · lint-staged |
| Package Manager | pnpm 10 |

## Project Structure

```
src/
├── client/
│   ├── trpc/             # tRPC client, QueryClient, provider
│   └── views/            # Page-level view components
├── components/
│   └── ui/               # 50+ shadcn/ui components, ready to use
├── hooks/                # Custom React hooks
├── lib/                  # Shared utilities
├── routes/               # TanStack file-based routes
│   ├── __root.tsx        # Root layout (HTML shell, providers)
│   ├── index.tsx         # Home route
│   └── api/trpc.$.ts    # tRPC HTTP handler
├── server/
│   ├── loader.ts         # Server-side data loading helpers
│   └── trpc/
│       ├── init.ts       # tRPC instance
│       ├── context.ts    # Request context factory
│       ├── procedure.ts  # Public & protected procedures
│       ├── middlewares.ts # Logging + auth middleware stubs
│       ├── router.ts     # Root app router
│       ├── caller.ts     # Server-side caller (for SSR loaders)
│       ├── link.ts       # Local link (zero-overhead SSR calls)
│       └── routes/       # tRPC route modules
├── styles/global.css     # Tailwind config + light/dark theme tokens
├── env.ts                # Type-safe environment variables
└── router.tsx            # TanStack router factory
docs/
└── init.md               # AI bootstrap playbook
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Dev server on `localhost:3000` |
| `pnpm build` | Production build (Vite + Nitro) |
| `pnpm start` | Preview production build |
| `pnpm lint` | Biome check + auto-fix |
| `pnpm lint:check` | Biome check (CI mode, no writes) |
| `pnpm format` | Biome format |
| `pnpm typecheck` | TypeScript type checking |

## Architecture

### tRPC Split-Link

The tRPC client uses a split-link strategy — zero-overhead on the server, batched HTTP on the client:

- **SSR**: Direct router invocation via `unstable_localLink` (no network round-trip)
- **Browser**: `httpBatchLink` to `/api/trpc`

Both paths share the same router and context. Behavior is identical regardless of environment.

### Adding an API Route

```ts
// 1. src/server/trpc/routes/user.ts
import { publicProcedure } from "../procedure"

export const userRouter = {
  me: publicProcedure.query(({ ctx }) => {
    return { id: "1", name: "Alice" }
  }),
}

// 2. Register in src/server/trpc/router.ts
export const appRouter = createTRPCRouter({
  example: exampleRouter,
  user: userRouter,
})

// 3. Call from any client component
const userQuery = useQuery(trpc.user.me.queryOptions())
```

### Server-Side Loading

```ts
import { serverLoader } from "@/server/loader"

export const Route = createFileRoute("/dashboard")({
  loader: () => serverLoader((caller) => caller.user.me()),
})
```

### Environment Variables

Runtime-validated via `@t3-oss/env-core` + Zod. Server vars are server-only; client vars require the `VITE_` prefix.

```ts
import { env } from "@/env"

env.SERVER_EXAMPLE   // server-only
env.VITE_EXAMPLE     // available everywhere
```

## License

MIT
