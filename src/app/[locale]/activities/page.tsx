import Link from "next/link";
import { activityYears } from "@/lib/activities";
import { Locale } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/activities", locale === "vi" ? "Hoạt động" : "Activities");
}

export default async function ActivityIndex({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Hoạt động" : "Activities"}</h1>
      <div className="card">
        <p className="muted">
          {isVi
            ? "Dữ liệu minh họa. Các mục dưới đây chỉ lấy từ bài báo đã có, chưa phải tổng hợp đầy đủ hoạt động từng năm."
            : "Demo data. The entries below come only from published articles and are not a full record of each year's activities."}
        </p>
      </div>
      {activityYears.map((y) => (
        <p key={y.year}>
          <Link href={`/${locale}/activities/${y.year}`}>{y.year}</Link> ({y.items.length})
        </p>
      ))}
    </>
  );
}
