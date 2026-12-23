import { createFileRoute, notFound } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { IndustryDetailPage } from "@/components/pages/IndustryDetailPage";
import { RouteError } from "@/components/site/RouteError";
import { findIndustry } from "@/content/industries";
import { industryHead } from "@/lib/seo";

export const Route = createFileRoute("/en/industries/$slug")({
  loader: ({ params }) => {
    if (!findIndustry(params.slug)) throw notFound();
    return null;
  },
  head: ({ params }) => industryHead(params.slug, "en"),
  component: IndustryDetailPage,
  notFoundComponent: NotFoundPage,
  errorComponent: RouteError,
});
