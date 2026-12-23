import { createFileRoute } from "@tanstack/react-router";

import { VerificationPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/verification")({
  head: () => (pageHead("/verification", "ar")),
  component: VerificationPage,
});
