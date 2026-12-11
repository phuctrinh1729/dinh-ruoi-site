import site from "../../content/dinh-ruoi.json";
import sources from "../../content/sources.json";

export type Locale = "vi" | "en";
export const locales: Locale[] = ["vi", "en"];

export const ui = {
  vi: { home: "Trang chủ", history: "Lịch sử", architecture: "Kiến trúc", festival: "Lễ hội", visit: "Tham quan", sources: "Nguồn", seeFirst: "Bạn nên xem gì", placeholder: "Video sẽ được bổ sung sau." },
  en: { home: "Home", history: "History", architecture: "Architecture", festival: "Festival", visit: "Visit", sources: "Sources", seeFirst: "What to see first", placeholder: "Video will be added later." },
} as const;

export { site, sources };
