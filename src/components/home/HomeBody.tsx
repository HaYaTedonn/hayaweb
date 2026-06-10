import { Marquee } from "@/components/animations/Marquee";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Pillars } from "@/components/home/Pillars";
import { VisitorGuide } from "@/components/home/VisitorGuide";
import { Voices } from "@/components/home/Voices";

const brandStripItems = [
  "Any industry, any size",
  "However small the task",
  "Web / iPad / Excel / AI",
  "Engineer × PM",
  "Available for engagement",
  "Tokyo, JP — full remote",
  "From paper & Excel to tools you'll keep using",
] as const;

export function HomeBody() {
  return (
    <>
      <Hero />
      <Marquee items={brandStripItems} duration={42} />
      <VisitorGuide />
      <Pillars />
      <Voices />
      <Manifesto />
    </>
  );
}
