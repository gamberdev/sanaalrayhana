import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/SimplePages";
import { legalHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => (legalHead("privacy", "ar")),
  component: Page,
});

function Page() {
  return <LegalPage slug="privacy" />;
}
