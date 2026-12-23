import { createFileRoute } from "@tanstack/react-router";

import { PackagesPage } from "@/components/pages/PackagesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/packages")({
  head: () => (pageHead("/packages", "en")),
  component: PackagesPage,
});
