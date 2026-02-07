// src/routes/index.tsx

import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/client/views/home";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <HomePage />;
}
