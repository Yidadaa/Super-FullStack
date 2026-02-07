# Testing & Mocking Best Practices

This document outlines the architectural patterns and best practices for testing and mocking within the project. These practices are designed to be framework-agnostic (though illustrated with Vitest/Node.js) and database-agnostic to provide a reliable foundation for AI agents and developers.

## 1. Directory Structure

A centralized `mock/` directory should be used to manage all testing utilities. This ensures isolation from production code and makes it easy to locate testing harnesses.

```text
src/mock/
├── setups/             # Environment-specific setups (e.g., DB initialization)
├── constant/           # Static mock data (JSON templates, fixed IDs)
├── helpers/            # Reusable factory functions (createTestUser, createStripeEvent)
└── setup.ts            # Main entry point for test framework (Vitest setup file)
```

## 2. Global Test Setup

Use a global setup file to initialize environment variables and mock global modules. This ensures every test run starts with a clean, consistent state.

### Environment Variable Mocking
Always mock your configuration/environment module to return static values. This avoids dependencies on `.env` files and ensures deterministic behavior.

```typescript
// Example: Mocking a T3-Env style configuration
vi.mock("@/env", () => ({
  env: {
    DATABASE_URL: "memory://",
    API_KEY: "test_key",
    // ... other static values
  }
}));
```

## 3. Database Mocking (Agnostic Approach)

To ensure high-speed and isolated tests, use **In-Memory** or **Ephemeral** databases. Avoid being tied to a specific engine (PostgreSQL/MySQL) by using an ORM or abstraction layer (e.g., Drizzle, Prisma).

### Best Practices:
1.  **Isolation**: Each test suite should ideally have Its own database instance or a clean state (transaction rollback or table truncation).
2.  **Automated Migrations**: The test setup should automatically apply migrations to the in-memory instance before tests run.
3.  **Agnostic Setup**: Define a generic `createTestDatabase` function.

```typescript
// Generic DB Setup Pattern
export async function createTestDatabase() {
  // 1. Detect or configure provider (SQLite In-Memory, PGlite, etc.)
  const client = createInMemoryClient(); 
  const db = drizzle(client, { schema });

  // 2. Locate migrations and apply
  const migrationPath = resolve(__dirname, "../../drizzle");
  await migrate(db, { migrationsFolder: migrationPath });

  return db;
}
```

## 4. Service & External API Mocking

Services should be mocked at the boundaries. If a service interacts with an external API (Email, Payment, Captcha), mock the library or the service class directly.

### Patterns:
- **Module Mocking**: Use `vi.mock` for external NPM packages (e.g., `resend`, `stripe`).
- **Functional Mocking**: Provide a mock implementation that returns success/failure payloads consistently.

```typescript
vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: async () => ({ error: null, data: { id: "mock_id" } }),
    };
  },
}));
```

## 5. Mock Factories & Constants

Avoid hardcoding complex objects inside test files. Use **Factory Functions** that leverage static constants to build realistic data.

- **Constants**: Store large, complex JSON structures (like Stripe Webhook payloads) in `src/mock/constant/`.
- **Factories**: Create helpers like `createTestUser` or `createStripeSubscription` that accept partial overrides.

```typescript
// Reusable Factory Pattern
export async function createTestUser(overrides = {}) {
  const user = await authService.api.createUser({
    body: { email: `test-${nanoid()}@example.com`, ...overrides }
  });
  return user;
}
```

## 6. Integration Testing with Context

When testing business logic (e.g., tRPC, API routes), create a helper to instantiate the handler with a **Mocked Context**. This context should include the mocked database and the current user's session.

```typescript
export function createTestCaller(authData) {
  const ctx = {
    db: mockedDb,
    user: authData.user,
    session: authData.session,
  };
  return createCaller(router)(ctx);
}
```

## 7. AI Agent Guidelines

When an AI agent is tasked with adding a feature or fixing a bug:
1.  **Verify Mocks**: Check `src/mock/setup.ts` to see if the required services are already mocked.
2.  **Extend Factories**: If a new data type is introduced, add a corresponding factory in `src/mock/`.
3.  **Use Agnostic DB**: Always prefer `createTestDatabase()` over connecting to a real dev/prod database.
4.  **Deterministic Data**: Use `nanoid()` or sequence counters for unique fields to avoid collisions in parallel test runs.
