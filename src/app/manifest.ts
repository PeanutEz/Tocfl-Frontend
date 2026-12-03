import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: `${base}/`,
    name: "Maomi Dictionary · NUTN",
    short_name: "Maomi Từ điển",
    description: "Từ điển Hoa – Việt và luyện thi TOCFL cho sinh viên Đại học Quốc gia Đài Nam (NUTN).",
    lang: "vi",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#f0f2f5",
    theme_color: "#b22222",
    icons: [
      { src: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${base}/icons/maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
