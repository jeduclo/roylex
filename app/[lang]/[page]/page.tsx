import { notFound } from "next/navigation";
import { Closing, Detail, Missing, PageHead } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { getDictionary, pageMetadata, pageSlugs, paths, type Locale, type PageKey } from "@/lib/i18n";
import { site } from "@/site.config";

/* About, Contact and Privacy live here because their addresses differ by language. */

type Props = { params: Promise<{ lang: Locale; page: string }> };

export const dynamicParams = false;
const keys = Object.keys(pageSlugs) as PageKey[];
export const generateStaticParams = ({ params }: { params: { lang: string } }) =>
  keys.map((k) => ({ page: pageSlugs[k][params.lang as Locale] }));

const keyOf = (lang: Locale, page: string) => keys.find((k) => pageSlugs[k][lang] === page);

export async function generateMetadata({ params }: Props) {
  const { lang, page } = await params;
  const key = keyOf(lang, page);
  if (!key) return {};
  const t = getDictionary(lang)[key];
  return pageMetadata(lang, (l) => paths.page(l, key), t.title, t.lead);
}

export default async function Page({ params }: Props) {
  const { lang, page } = await params;
  const key = keyOf(lang, page);
  if (!key) notFound();
  const { title, lead } = getDictionary(lang)[key];
  const Body = { about: About, contact: Contact, privacy: Privacy }[key];
  return (
    <>
      <PageHead title={title} lead={lead} />
      <Body lang={lang} />
    </>
  );
}

function About({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).about;
  return (
    <>
      <section className="tint">
        <div className="wrap section split">
          <h2>{t.principlesTitle}</h2>
          <dl className="terms">
            {t.principles.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap section split">
        <h2>{t.cpaTitle}</h2>
        <p className="lead">{t.cpa}</p>
      </section>
      {(site.team.length > 0 || !site.published) && (
        <section className="wrap section split team">
          <h2>{t.teamTitle}</h2>
          {site.team.length > 0 ? (
            <dl className="terms">
              {site.team.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}<small>{m.role[lang]}</small></dt>
                  <dd>{m.bio[lang]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p><Missing lang={lang} what={t.teamMissing} /></p>
          )}
        </section>
      )}
      <Closing lang={lang} />
    </>
  );
}

function Contact({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.contact;
  return (
    <div className="wrap page-body contact">
      <ContactForm
        lang={lang}
        t={t.form}
        services={dict.services.map((s) => s.name)}
        privacyHref={paths.page(lang, "privacy")}
      />
      <section>
        <h2>{t.detailsTitle}</h2>
        <dl className="rows">
          <Detail lang={lang} label={t.email} value={site.email} href={`mailto:${site.email}`} />
          <Detail lang={lang} label={t.phone} value={site.phone} href={`tel:+1${site.phone.replace(/\D/g, "")}`} />
          <Detail lang={lang} label={t.address} value={site.address[lang]} />
          <Detail lang={lang} label={t.hours} value={site.hours[lang]} />
        </dl>
        {site.address[lang] && (
          <p className="map">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address[lang])}`}>{t.map}</a>
          </p>
        )}
      </section>
    </div>
  );
}

function Privacy({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.privacy;
  return (
    <div className="wrap page-body prose">
      {t.sections.map((s) => (
        <section key={s.name}>
          <h2>{s.name}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      <dl className="rows">
        {site.privacyOfficer && <Detail lang={lang} label={t.officer} value={site.privacyOfficer} />}
        <Detail lang={lang} label={dict.contact.email} value={site.email} href={`mailto:${site.email}`} />
      </dl>
    </div>
  );
}
