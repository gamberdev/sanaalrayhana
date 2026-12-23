import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/SimplePages";
import { legalHead } from "@/lib/seo";

export const Route = createFileRoute("/refund-policy")({
  head: () => (legalHead("refund-policy", "ar")),
  component: Page,
});

function Page() {
  return <LegalPage slug="refund-policy" />;
}
