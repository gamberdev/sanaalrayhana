import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/SimplePages";
import { legalHead } from "@/lib/seo";

export const Route = createFileRoute("/subscription-policy")({
  head: () => (legalHead("subscription-policy", "ar")),
  component: Page,
});

function Page() {
  return <LegalPage slug="subscription-policy" />;
}
