import { Closing, PageHead, ServiceLedger } from "@/components/blocks";
import { getDictionary, pageMetadata, paths, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const t = getDictionary(lang).servicesPage;
  return pageMetadata(lang, paths.services, t.title, t.lead);
}

export default async function Services({ params }: Props) {
  const { lang } = await params;
  const t = getDictionary(lang).servicesPage;
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="wrap page-body">
        <ServiceLedger lang={lang} />
      </div>
      <Closing lang={lang} />
    </>
  );
}
