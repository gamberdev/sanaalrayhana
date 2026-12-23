import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/SimplePages";
import { legalHead } from "@/lib/seo";

export const Route = createFileRoute("/en/privacy")({
  head: () => (legalHead("privacy", "en")),
  component: Page,
});

function Page() {
  return <LegalPage slug="privacy" />;
}
