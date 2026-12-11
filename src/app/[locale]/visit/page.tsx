import { site, Locale } from "@/lib/data";
import { SourceTags } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/visit", locale === "vi" ? "Tham quan" : "Visit");
}

export default async function Visit({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Tham quan" : "Visit"}</h1>
      <h2>{isVi ? "Địa chỉ" : "Address"}</h2>
      <p>{isVi ? site.location.vi : site.location.en}</p>
      <h2>{isVi ? "Đường đi" : "Directions"}</h2>
      <p>
        {isVi ? site.howToGet.vi : site.howToGet.en}
        <SourceTags ids={site.howToGet.sources} />
      </p>
      <div className="card">
        <p className="muted">
          {isVi
            ? "Chưa có thông tin đáng tin cậy về giờ mở cửa và vé. Vui lòng kiểm tra tại chỗ hoặc với ban quản lý di tích trước khi đến."
            : "Opening hours and ticket information have not been verified yet. Please check on site or with the site management before visiting."}
        </p>
      </div>
    </>
  );
}
