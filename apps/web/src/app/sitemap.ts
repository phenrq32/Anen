import type { MetadataRoute } from "next";
import { getPublicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getPublicEnv()?.siteUrl;
  if (!site) return [];
  return ["", "/privacidade", "/termos"].map((path) => ({ url: `${site}${path}` }));
}
