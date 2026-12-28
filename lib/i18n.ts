import type { Metadata } from "next";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { site } from "@/site.config";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const other = (l: Locale): Locale => (l === "fr" ? "en" : "fr");

const dictionaries = { en, fr };
export const getDictionary = (l: Locale) => dictionaries[l];

/** Each language has its own page addresses. Folder names in app/[lang] must match. */
export const pageSlugs = {
  about: { en: "about", fr: "a-propos" },
  contact: { en: "contact", fr: "contact" },
  privacy: { en: "privacy", fr: "confidentialite" },
} as const;
export type PageKey = keyof typeof pageSlugs;

export const paths = {
  home: (l: Locale) => `/${l}`,
  services: (l: Locale) => `/${l}/services`,
  service: (l: Locale, i: number) => `/${l}/services/${dictionaries[l].services[i].slug}`,
  page: (l: Locale, key: PageKey) => `/${l}/${pageSlugs[key][l]}`,
};

/** Every page as an English/French pair: used by the language switch and the sitemap. */
export const pairs: Record<Locale, string>[] = [
  paths.home,
  paths.services,
  ...en.services.map((_, i) => (l: Locale) => paths.service(l, i)),
  ...(Object.keys(pageSlugs) as PageKey[]).map((k) => (l: Locale) => paths.page(l, k)),
].map((f) => ({ en: f("en"), fr: f("fr") }));

export function pageMetadata(l: Locale, path: (l: Locale) => string, title?: string, description?: string): Metadata {
  const t = dictionaries[l].meta;
  const fullTitle = title ? `${title} | ${site.name}` : t.title;
  const desc = description ?? t.description;
  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: path(l),
      languages: { "en-CA": path("en"), "fr-CA": path("fr"), "x-default": path("fr") },
    },
    openGraph: { title: fullTitle, description: desc, url: path(l), siteName: site.name, locale: `${l}_CA`, type: "website" },
    robots: site.published ? undefined : { index: false, follow: false },
  };
}
