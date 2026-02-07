import { getRequestHeaders } from "@tanstack/react-start/server"
import { unstable_localLink } from "@trpc/client"
import superjson from "superjson"
import { createTRPCContext } from "./context"
import { appRouter } from "./router"

export const serverLink = unstable_localLink({
	router: appRouter,
	transformer: superjson,
	async createContext() {
		const headers = await getRequestHeaders()
		return createTRPCContext({ headers })
	},
})
