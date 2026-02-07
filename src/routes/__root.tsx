/// <reference types="vite/client" />
import { Outlet, createRootRoute, Scripts } from "@tanstack/react-router";

import globalCss from "@/styles/global.css?url";
import { TrpcProvider } from "@/client/trpc/provider";

export const Route = createRootRoute({
  component: RootDocument,
});

function RootDocument() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Step1.dev Starter</title>
        <link rel="stylesheet" href={globalCss} />
        <link rel="icon" href="favicon.png" />
      </head>
      <body>
        <TrpcProvider>
          <Outlet />
        </TrpcProvider>
        <Scripts />
      </body>
    </html>
  );
}
