import { createFileRoute } from "@tanstack/react-router";

import { VerificationPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/verification")({
  head: () => (pageHead("/verification", "en")),
  component: VerificationPage,
});
