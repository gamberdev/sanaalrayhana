import { createFileRoute } from "@tanstack/react-router";

import { FounderPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/founder")({
  head: () => (pageHead("/founder", "ar")),
  component: FounderPage,
});
