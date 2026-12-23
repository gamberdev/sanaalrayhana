import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { organizationJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("/", "ar"),
    scripts: [{ type: "application/ld+json", children: organizationJsonLd() }],
  }),
  component: HomePage,
});
