import { createFileRoute } from "@tanstack/react-router";

import { RoiPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/roi-calculator")({
  head: () => (pageHead("/roi-calculator", "ar")),
  component: RoiPage,
});
