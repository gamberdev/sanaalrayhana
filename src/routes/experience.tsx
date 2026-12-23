import { createFileRoute } from "@tanstack/react-router";

import { ExperiencePage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/experience")({
  head: () => pageHead("/experience", "ar"),
  component: ExperiencePage,
});
