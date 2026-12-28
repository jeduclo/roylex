import type { MetadataRoute } from "next";
import { locales, pairs } from "@/lib/i18n";
import { siteUrl } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return pairs.flatMap((p) =>
    locales.map((l) => ({
      url: siteUrl + p[l],
      alternates: { languages: { "en-CA": siteUrl + p.en, "fr-CA": siteUrl + p.fr } },
    })),
  );
}
