import Link from "next/link";
import { Closing, ServiceLedger } from "@/components/blocks";
import { CrossArt } from "@/components/CrossArt";
import { DeadlineFinder } from "@/components/DeadlineFinder";
import { getDictionary, pageMetadata, paths, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale }> };

export const generateMetadata = async ({ params }: Props) => pageMetadata((await params).lang, paths.home);

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const t = getDictionary(lang);
  // One sentence per line in the headline.
  const headline = t.hero.title.split(/(?<=\.) /);

  return (
    <>
      <section className="hero">
        <CrossArt />
        <div className="wrap">
          <div className="hero-text">
            <h1>{headline.map((line) => <span key={line}>{line} </span>)}</h1>
            <p className="lead">{t.hero.lead}</p>
            <p className="actions">
              <Link href={paths.page(lang, "contact")} className="btn btn-accent">{t.cta}</Link>
              <Link href={paths.services(lang)}>{t.hero.secondary}</Link>
            </p>
          </div>
        </div>
      </section>

      <DeadlineFinder lang={lang} t={t.deadlines} />

      <section className="services">
        <div className="wrap section">
        <div className="section-head">
          <h2>{t.servicesIntro.title}</h2>
          <p>{t.servicesIntro.lead}</p>
        </div>
        <ServiceLedger lang={lang} />
        </div>
      </section>

      <section className="tint">
        <div className="wrap section split">
          <h2>{t.clients.title}</h2>
          <dl className="terms">
            {t.clients.items.map((c) => (
              <div key={c.name}>
                <dt>{c.name}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2>{t.steps.title}</h2>
        <ol className="steps">
          {t.steps.items.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Closing lang={lang} />
    </>
  );
}
