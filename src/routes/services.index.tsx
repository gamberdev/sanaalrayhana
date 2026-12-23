import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/pages/ServicesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => (pageHead("/services", "ar")),
  component: ServicesPage,
});
