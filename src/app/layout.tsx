import type { Metadata, Viewport } from "next";
import { Baloo_2, Mali } from "next/font/google";
import { ThemedToaster } from "@/components/ui/ThemeSwitch";
import SideDecor from "@/components/ui/SideDecor";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { PWA_INIT_SCRIPT } from "@/lib/pwa";
import { DEFAULT_FONT_STYLE, FONT_INIT_SCRIPT } from "@/lib/font-style";
import "./globals.css";

// Font cho tuỳ chọn Cài đặt > Kiểu chữ (mặc định Viết tay = Mali). Tự host lúc build (chạy được với static export).
// preload: false để không tải sẵn mọi cỡ chữ; trình duyệt chỉ tải font mà <html data-font> dùng tới (xem globals.css).
const baloo = Baloo_2({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-baloo",
  display: "swap",
  preload: false,
});
const mali = Mali({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mali",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Maomi Dictionary · NUTN",
  description: "Từ điển Hoa – Việt, luyện gõ, luyện đọc và luyện thi TOCFL cho sinh viên Đại học Quốc gia Đài Nam (NUTN).",
  appleWebApp: { capable: true, title: "Maomi Từ điển", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b22222",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${baloo.variable} ${mali.variable}`} data-font={DEFAULT_FONT_STYLE} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: FONT_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PWA_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen px-1.5 py-2 antialiased sm:px-5 sm:py-5">
        {children}
        <SideDecor variant="dictionary" />
        <ThemedToaster />
      </body>
    </html>
  );
}
