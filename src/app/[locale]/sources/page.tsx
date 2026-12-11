import { Locale } from "@/lib/data";
import { SourceList } from "@/components/Sources";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, "/sources", locale === "vi" ? "Nguồn tư liệu" : "Sources");
}

export default async function Sources({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isVi = locale === "vi";
  return (
    <>
      <h1>{isVi ? "Nguồn tư liệu" : "Sources"}</h1>
      <p className="muted">
        {isVi
          ? "Các mã [S1]–[S10] trong trang ứng với nguồn dưới đây. Đa số là báo chí và tư liệu địa phương; cần bổ sung sử liệu gốc khi có."
          : "Codes [S1]–[S10] refer to the sources below. Most are press and local materials; original historical records should be added when available."}
      </p>
      <SourceList />
    </>
  );
}
