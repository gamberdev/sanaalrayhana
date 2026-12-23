import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/faq")({
  head: () => (pageHead("/faq", "en")),
  component: FaqPage,
});
