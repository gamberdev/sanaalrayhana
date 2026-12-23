import { createFileRoute, notFound } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { ServiceDetailPage } from "@/components/pages/ServiceDetailPage";
import { RouteError } from "@/components/site/RouteError";
import { findService } from "@/content/services";
import { serviceHead } from "@/lib/seo";

export const Route = createFileRoute("/en/services/$slug")({
  loader: ({ params }) => {
    if (!findService(params.slug)) throw notFound();
    return null;
  },
  head: ({ params }) => serviceHead(params.slug, "en"),
  component: ServiceDetailPage,
  notFoundComponent: NotFoundPage,
  errorComponent: RouteError,
});
