import { createFileRoute } from "@tanstack/react-router";

import { ExperiencePage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/experience")({
  head: () => pageHead("/experience", "en"),
  component: ExperiencePage,
});
