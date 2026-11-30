import type { NextConfig } from "next";

// Site được build thành file tĩnh (thư mục `out/`) để deploy lên GitHub Pages hoặc hosting tĩnh bất kỳ.
// Nếu deploy dưới một đường dẫn con (vd: https://<user>.github.io/Tocfl) thì đặt NEXT_PUBLIC_BASE_PATH=/Tocfl.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Lúc dev, Next chuyển tiếp /api/* sang Worker (cổng 8787) để trang và API cùng một địa chỉ như khi deploy,
// nhờ vậy cookie phiên SameSite=Strict hoạt động mà không cần CORS.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  ...(isDev
    ? {
        skipTrailingSlashRedirect: true,
        rewrites: async () => [{ source: "/api/:path*", destination: "http://127.0.0.1:8787/api/:path*", basePath: false as const }],
      }
    : { output: "export" }),
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    // Site key Turnstile là thông tin công khai. Chấp nhận cả tên TURNSTILE_SITE_KEY (không tiền tố) để nhúng vào bundle.
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || process.env.TURNSTILE_SITE_KEY || "",
  },
};

export default nextConfig;
