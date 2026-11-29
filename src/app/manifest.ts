import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "hayaweb — 鈴木 颯 / Hayate Suzuki",
    short_name: "hayaweb",
    description:
      "一人で、立ち上げ切る。— 要件定義から運用まで、ゲーム・Web・組込の経験を持つフルスタックエンジニア。",
    start_url: asset("/"),
    scope: asset("/"),
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#fafaf9",
    lang: "ja",
    icons: [
      {
        src: asset("/icon"),
        sizes: "any",
        type: "image/png",
      },
      {
        src: asset("/apple-icon"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
