import { createFileRoute } from "@tanstack/react-router";

import { PackagesPage } from "@/components/pages/PackagesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/packages")({
  head: () => (pageHead("/packages", "ar")),
  component: PackagesPage,
});
