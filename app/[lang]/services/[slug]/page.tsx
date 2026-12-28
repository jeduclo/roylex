import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, ServiceLedger } from "@/components/blocks";
import { getDictionary, pageMetadata, paths, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { lang: string } }) =>
  getDictionary(params.lang as Locale).services.map(({ slug }) => ({ slug }));

const indexOf = (lang: Locale, slug: string) => getDictionary(lang).services.findIndex((s) => s.slug === slug);

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const i = indexOf(lang, slug);
  if (i < 0) return {};
  const s = getDictionary(lang).services[i];
  return pageMetadata(lang, (l) => paths.service(l, i), s.name, s.summary);
}

export default async function Service({ params }: Props) {
  const { lang, slug } = await params;
  const i = indexOf(lang, slug);
  if (i < 0) notFound();
  const t = getDictionary(lang).servicesPage;
  const s = getDictionary(lang).services[i];

  return (
    <>
      <PageHead title={s.name} lead={s.intro}>
        <p className="actions">
          <Link href={paths.page(lang, "contact")} className="btn btn-accent">{t.ask}</Link>
        </p>
      </PageHead>
      <div className="wrap page-body columns">
        <section>
          <h2>{t.includes}</h2>
          <ul className="lines">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section>
          <h2>{t.bring}</h2>
          <ul className="lines">{s.bring.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>{t.others}</h2>
          <ServiceLedger lang={lang} skip={i} />
        </div>
      </section>
    </>
  );
}
