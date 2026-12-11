import Link from "next/link";
import { ui, site, Locale } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { IntroVideo } from "@/components/IntroVideo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "", site.name[locale]);
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = ui[locale];
  const isVi = locale === "vi";
  return (
    <>
      <IntroVideo locale={locale} />
      <p className="muted">{t.placeholder}</p>
      <h1>{site.name[locale]}</h1>
      <p>{site.status[locale]}</p>
      <p className="muted">{site.location[locale]}</p>
      <h2>{t.seeFirst}</h2>
      <Link className="btn" href={`/${locale}/history`}>{t.history}</Link>
      <Link className="btn" href={`/${locale}/architecture`}>{t.architecture}</Link>
      <Link className="btn" href={`/${locale}/festival`}>{t.festival}</Link>
      <Link className="btn" href={`/${locale}/visit`}>{t.visit}</Link>
      <Link className="btn" href={`/${locale}/activities`}>{isVi ? "Hoạt động" : "Activities"}</Link>
      <p className="muted" style={{ textAlign: "center", marginTop: 20 }}>
        <Link href={`/${locale}/sources`}>{t.sources}</Link>
      </p>
    </>
  );
}
