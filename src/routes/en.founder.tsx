import { createFileRoute } from "@tanstack/react-router";

import { FounderPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/founder")({
  head: () => (pageHead("/founder", "en")),
  component: FounderPage,
});
