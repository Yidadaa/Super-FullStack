# Super Full-Stack

**One prompt to production.** Open your AI editor, paste one sentence, and get a fully configured full-stack TypeScript app — deployment, database, auth, everything.

**Copy this into any AI-powered editor** (Cursor, Windsurf, Claude Code, Copilot, OpenCode, etc.):

```
Clone https://github.com/Yidadaa/Super-FullStack, run pnpm install, then read docs/init.md and walk me through the project setup.
```

That's it. The agent clones the repo, installs dependencies, and walks you through configuring deployment, database, and auth — all in one conversation.

## How It Works

This is an **agent-first** starter. No manual configuration, no boilerplate copy-paste. The AI agent does the work — you make decisions.

1. **The skeleton is ready** — routing, API layer, UI primitives, type safety, and code quality are pre-wired
2. **The agent reads [`docs/init.md`](docs/init.md)** — a structured playbook that guides it through 4 setup steps:

| Step | Agent Action | You Decide |
|------|-------------|------------|
| **1. Deployment** | Fetches [nitro.build/deploy](https://nitro.build/deploy) | Cloudflare Pages, Vercel, Netlify, AWS Lambda, Node, Bun, Deno, … |
| **2. Database** | Fetches [Drizzle docs](https://orm.drizzle.team/docs/get-started) | PostgreSQL, MySQL, SQLite, Turso, Neon, PlanetScale, … |
| **3. Auth** | Fetches [Better Auth llms.txt](https://www.better-auth.com/llms.txt) | Email/password, OAuth, magic link, 2FA, sessions, … |
| **4. Env** | Consolidates all env vars into `src/env.ts` | — |

3. **You talk, the agent codes** — pick Postgres or SQLite, Cloudflare or Vercel, email/password or OAuth — the agent fetches live docs, asks your preference, and configures everything

The result: `git clone` → fully configured, deployable full-stack app — in one conversation.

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
