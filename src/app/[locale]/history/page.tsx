import { site, Locale } from "@/lib/data";
import { SourceTags } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/history", locale === "vi" ? "Lịch sử" : "History");
}

export default async function History({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Lịch sử" : "History"}</h1>
      <ul className="timeline" style={{ paddingLeft: 18 }}>
        {site.timeline.map((item) => (
          <li key={item.year}>
            <strong>{item.year}</strong> – {isVi ? item.vi : item.en}
            <SourceTags ids={item.sources} />
          </li>
        ))}
      </ul>
      <div className="card">
        <p className="muted">
          {isVi ? site.legend.vi : site.legend.en}
          <SourceTags ids={site.legend.sources} />
        </p>
      </div>
    </>
  );
}
