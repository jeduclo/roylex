import Link from "next/link";
import type { ReactNode } from "react";
import { CrossArt } from "@/components/CrossArt";
import { getDictionary, paths, type Locale } from "@/lib/i18n";
import { site } from "@/site.config";

/** Shows a value, or a yellow "to add" note while the site is unpublished. */
export function Detail({ lang, label, value, href }: { lang: Locale; label: string; value: string; href?: string }) {
  if (!value && site.published) return null;
  return (
    <div className="row">
      <dt>{label}</dt>
      <dd>{value ? href ? <a href={href}>{value}</a> : value : <Missing lang={lang} what={label.toLowerCase()} />}</dd>
    </div>
  );
}

export function Missing({ lang, what }: { lang: Locale; what: string }) {
  return (
    <span className="todo">
      {getDictionary(lang).missing} {what}
    </span>
  );
}

/** Navy title band used at the top of every inner page. */
export function PageHead({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="page-head">
      <CrossArt />
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </div>
  );
}

/** Services listed like lines in a ledger. */
export function ServiceLedger({ lang, skip }: { lang: Locale; skip?: number }) {
  return (
    <ul className="ledger">
      {getDictionary(lang).services.map((s, i) =>
        i === skip ? null : (
          <li key={s.slug}>
            <Link href={paths.service(lang, i)}>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

export function Closing({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <h2>{t.closing.title}</h2>
          <p>{t.closing.text}</p>
        </div>
        <Link href={paths.page(lang, "contact")} className="btn btn-light">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
