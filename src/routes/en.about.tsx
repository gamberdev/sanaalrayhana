import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/about")({
  head: () => (pageHead("/about", "en")),
  component: AboutPage,
});
