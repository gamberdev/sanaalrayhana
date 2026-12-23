import { createFileRoute } from "@tanstack/react-router";

import { IndustriesPage } from "@/components/pages/IndustriesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => (pageHead("/industries", "ar")),
  component: IndustriesPage,
});
