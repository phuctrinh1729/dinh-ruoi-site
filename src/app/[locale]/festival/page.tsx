import { site, Locale } from "@/lib/data";
import { SourceTags } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/festival", locale === "vi" ? "Lễ hội" : "Festival");
}

export default async function Festival({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Lễ hội" : "Festival"}</h1>
      <p>
        {isVi ? site.festival.vi : site.festival.en}
        <SourceTags ids={site.festival.sources} />
      </p>
      <div className="card">
        <p className="muted">
          {isVi
            ? "Ngày lễ theo âm lịch. Ngày dương lịch thay đổi mỗi năm, cần đối chiếu lịch âm trước khi đến."
            : "The festival follows the lunar calendar, so the solar date changes each year. Check the lunar date before visiting."}
        </p>
      </div>
    </>
  );
}
