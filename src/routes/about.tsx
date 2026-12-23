import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => (pageHead("/about", "ar")),
  component: AboutPage,
});
