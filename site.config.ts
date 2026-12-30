/**
 * YOUR DETAILS: edit this file first.
 *
 * While `published` is false, empty fields appear on the site as yellow
 * "to add" notes and search engines are asked not to index the site.
 * Once everything is filled in, set `published` to true.
 */
export const site = {
  name: "ROYLEX",
  legalName: "ROYLEX Comptabilité et Fiscalité inc.",
  published: false,

  email: "info@roylex.ca",
  phone: "581 890-5920",
  address: {
    en: "1020 rue Bouvier, Suite 400, Québec, Quebec  G2K 0K9",
    fr: "1020, rue Bouvier, bureau 400, Québec (Québec)  G2K 0K9",
  },
  hours: {
    en: "Monday to Friday, 9 a.m. to 4 p.m.",
    fr: "Du lundi au vendredi, de 9 h à 16 h",
  },
  /** Person responsible for personal information. Appears on the privacy page once filled in. */
  privacyOfficer: "",
  linkedin: "", // full URL, optional

  /** Shown on the About page. Add one entry per person. */
  team: [] as {
    name: string;
    role: { en: string; fr: string };
    bio: { en: string; fr: string };
  }[],
};

/** Public address of the site. Vercel fills in the second value by itself. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
