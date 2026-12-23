import { createServerFn } from "@tanstack/react-start";

import { fetchSiteConfig } from "./site.server";

export const getSiteConfig = createServerFn({ method: "GET" }).handler(async () => fetchSiteConfig());
