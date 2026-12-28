import type { MetadataRoute } from "next";
import { siteUrl } from "@/site.config";

// While site.config.ts has published: false, each page carries a "noindex" tag.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
