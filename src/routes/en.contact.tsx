import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/SimplePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/contact")({
  head: () => (pageHead("/contact", "en")),
  component: ContactPage,
});
