import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Đình Ruối – Đình Kiến Quốc",
  description: "Giới thiệu di tích lịch sử – văn hóa quốc gia Đình Ruối",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
