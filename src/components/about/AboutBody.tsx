"use client";

import { AboutCta } from "@/components/about/AboutCta";
import { Identity } from "@/components/about/Identity";
import { Skills } from "@/components/about/Skills";
import { Stance } from "@/components/about/Stance";
import { Story } from "@/components/about/Story";
import { Timeline } from "@/components/about/Timeline";

export function AboutBody() {
  return (
    <>
      <Identity />
      <Story />
      <Timeline />
      <Skills />
      <Stance />
      <AboutCta />
    </>
  );
}
