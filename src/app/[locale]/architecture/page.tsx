import { site, Locale } from "@/lib/data";
import { SourceTags } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/architecture", locale === "vi" ? "Kiến trúc" : "Architecture");
}

export default async function Architecture({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Kiến trúc" : "Architecture"}</h1>
      <p>
        {isVi ? site.architecture.vi : site.architecture.en}
        <SourceTags ids={site.architecture.sources} />
      </p>
      <div className="card">
        <p className="muted">{isVi ? site.conservationNote.vi : site.conservationNote.en}<SourceTags ids={site.conservationNote.sources} /></p>
      </div>
    </>
  );
}
