import { getRequestHeaders } from "@tanstack/react-start/server";
import { createTRPCContext } from "./context";
import { appRouter } from "./router";

export function createCaller() {
  const headers = getRequestHeaders();
  const ctx = createTRPCContext({ headers });
  return appRouter.createCaller(ctx);
}

export type ServerCaller = ReturnType<typeof createCaller>;
