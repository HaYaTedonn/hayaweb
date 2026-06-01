import type { Metadata } from "next";
import { LabParticlesBody } from "@/components/lab/LabParticlesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Particle Field — Lab",
  description:
    "Three.js + React Three Fiber で組んだ 6000 粒子のインタラクティブ 3D シーン。マウスに反応して粒子が散る。",
  alternates: {
    canonical: `${siteUrl}/lab/particles`,
    languages: {
      "ja-JP": `${siteUrl}/lab/particles`,
      en: `${siteUrl}/en/lab/particles`,
      "x-default": `${siteUrl}/lab/particles`,
    },
  },
};

export default function ParticleLabPage() {
  return <LabParticlesBody />;
}
