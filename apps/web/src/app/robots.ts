import type { MetadataRoute } from "next";
import { getPublicEnv } from "@/lib/env";

/** Só as páginas públicas são indexadas; tudo o resto exige sessão. */
export default function robots(): MetadataRoute.Robots {
  const site = getPublicEnv()?.siteUrl;
  return {
    rules: { userAgent: "*", allow: ["/$", "/privacidade", "/termos"], disallow: "/" },
    ...(site ? { sitemap: `${site}/sitemap.xml` } : {}),
  };
}
