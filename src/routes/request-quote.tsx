import { createFileRoute } from "@tanstack/react-router";

import { RequestQuotePage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/request-quote")({
  head: () => (pageHead("/request-quote", "ar")),
  component: RequestQuotePage,
});
