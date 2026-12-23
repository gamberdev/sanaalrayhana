import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of the experience page: kept as a permanent redirect.
export const Route = createFileRoute("/founder")({
  beforeLoad: () => {
    throw redirect({ to: "/experience", statusCode: 301 });
  },
});
