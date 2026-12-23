import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/SimplePages";
import { legalHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => (legalHead("terms", "ar")),
  component: Page,
});

function Page() {
  return <LegalPage slug="terms" />;
}
