import "@fontsource-variable/archivo/standard.css";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { getDictionary, isLocale, locales, pairs, paths } from "@/lib/i18n";
import { site, siteUrl } from "@/site.config";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#12304b" };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const links = [
    { href: paths.services(lang), label: t.nav.services },
    { href: paths.page(lang, "about"), label: t.nav.about },
  ];

  return (
    <html lang={`${lang}-CA`}>
      <body>
        <a href="#content" className="skip">{t.nav.skip}</a>
        <Header lang={lang} t={t.nav} cta={t.cta} links={links} contactHref={paths.page(lang, "contact")} pairs={pairs} />
        <main id="content">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <div>
              <Logo className="brand" />
              <p>{t.footer.tagline}</p>
              {site.address[lang] && <address>{site.address[lang]}</address>}
            </div>
            <ul>
              {t.services.map((s, i) => (
                <li key={s.slug}><Link href={paths.service(lang, i)}>{s.name}</Link></li>
              ))}
            </ul>
            <ul>
              <li><Link href={paths.page(lang, "about")}>{t.nav.about}</Link></li>
              <li><Link href={paths.page(lang, "contact")}>{t.nav.contact}</Link></li>
              <li><Link href={paths.page(lang, "privacy")}>{t.footer.privacy}</Link></li>
              {site.linkedin && <li><a href={site.linkedin}>LinkedIn</a></li>}
            </ul>
            <p className="legal">
              {t.footer.disclaimer}
              <br />© {new Date().getFullYear()} {site.legalName} {t.footer.rights}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
