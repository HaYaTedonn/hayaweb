import type { Metadata } from "next";
import { LabParticlesBody } from "@/components/lab/LabParticlesBody";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Particle Field — Lab",
  description:
    "6,000 particles in Three.js + React Three Fiber. Mouse-reactive 3D scene with vertex-shader orbits.",
  openGraph: {
    locale: "en_US",
    title: "Particle Field — Lab — hayaweb",
    description:
      "6,000 particles in Three.js + R3F, mouse-reactive 3D scene.",
  },
  alternates: {
    canonical: `${siteUrl}/en/lab/particles`,
    languages: {
      "ja-JP": `${siteUrl}/lab/particles`,
      en: `${siteUrl}/en/lab/particles`,
      "x-default": `${siteUrl}/lab/particles`,
    },
  },
};

export default function ParticleLabPageEn() {
  return <LabParticlesBody />;
}
