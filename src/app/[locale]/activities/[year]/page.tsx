import { activityYears } from "@/lib/activities";
import { Locale } from "@/lib/data";
import { SourceTags } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return activityYears.flatMap((y) => [
    { locale: "vi" as Locale, year: y.year },
    { locale: "en" as Locale, year: y.year },
  ]);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; year: string }> }) {
  const { locale, year } = await params;
  return pageMeta(locale, `/activities/${year}`, locale === "vi" ? `Hoạt động năm ${year}` : `Activities in ${year}`);
}

export default async function ActivityYear({ params }: { params: Promise<{ locale: Locale; year: string }> }) {
  const { locale, year } = await params;
  const isVi = locale === "vi";
  const data = activityYears.find((y) => y.year === year);
  if (!data) return <p>{isVi ? "Không có dữ liệu." : "No data."}</p>;
  return (
    <>
      <h1>{isVi ? `Hoạt động năm ${year}` : `Activities in ${year}`}</h1>
      {data.items.map((a, i) => (
        <div className="card" key={i}>
          <p className="muted" style={{ margin: 0 }}>
            {a.date} · {a.status}
          </p>
          <h2 style={{ marginTop: 6, fontSize: "1.05rem" }}>{isVi ? a.title.vi : a.title.en}</h2>
          <p>
            {isVi ? a.description.vi : a.description.en}
            <SourceTags ids={a.sources} />
          </p>
        </div>
      ))}
    </>
  );
}
