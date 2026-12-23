import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of the experience page: kept as a permanent redirect.
export const Route = createFileRoute("/en/founder")({
  beforeLoad: () => {
    throw redirect({ to: "/en/experience", statusCode: 301 });
  },
});
