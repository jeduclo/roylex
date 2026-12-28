"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/en";
import { Logo } from "@/components/Logo";
import type { Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  t: Dictionary["nav"];
  cta: string;
  links: { href: string; label: string }[];
  contactHref: string;
  pairs: Record<Locale, string>[];
};

export function Header({ lang, t, cta, links, contactHref, pairs }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const target: Locale = lang === "fr" ? "en" : "fr";
  const switchHref = pairs.find((p) => p[lang] === pathname)?.[target] ?? `/${target}`;

  return (
    <header className="header">
      <div className="wrap header-in">
        <Link href={`/${lang}`} className="brand" aria-label={t.home}>
          <Logo />
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? t.close : t.menu}
        </button>
        <nav id="main-nav" aria-label={t.main} data-open={open}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href || pathname.startsWith(`${l.href}/`) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <Link href={switchHref} hrefLang={target} lang={target} className="lang">
            {target === "fr" ? "Français" : "English"}
          </Link>
          <Link href={contactHref} className="btn btn-accent">
            {cta}
          </Link>
        </nav>
      </div>
    </header>
  );
}
