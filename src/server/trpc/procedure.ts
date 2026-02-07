import { t } from "./init"
import { authMiddleware, loggingMiddleware } from "./middlewares"

export { createTRPCRouter, t } from "./init"

export const publicProcedure = t.procedure.use(loggingMiddleware)
export const protectedProcedure = t.procedure.use(loggingMiddleware).use(authMiddleware)
