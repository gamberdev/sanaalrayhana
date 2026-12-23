import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => (pageHead("/faq", "ar")),
  component: FaqPage,
});
