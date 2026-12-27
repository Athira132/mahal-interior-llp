"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
} from "@/components/motion/ArchitecturalReveal";

export function VisionSection() {
  return (
    <section className="border-y border-onyx/10 bg-limestone py-24 sm:py-32 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14">
        <div className="lg:col-span-6">
          <FadeIn>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              07 — {SITE_CONFIG.vision.heading}
            </p>
          </FadeIn>
          <MaskedHeading
            as="h2"
            className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-onyx sm:text-5xl lg:text-[4rem]"
          >
            {SITE_CONFIG.vision.statement}
          </MaskedHeading>
          <FadeIn delay={0.15}>
            <div className="my-7 h-px w-16 bg-bronze" />
            <p className="max-w-lg text-base leading-relaxed text-espresso/80">
              Rooted in Nadapuram and Kallachi, Kozhikode, we pair enduring
              craftsmanship with disciplined execution to elevate interior
              architecture across every corner of Kerala.
            </p>
          </FadeIn>
        </div>

        <div className="lg:col-span-6">
          <CurtainReveal>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-porcelain">
              <Image
                src="/images/concept/bedroom.jpg"
                alt="Illustrative luxury master bedroom architectural concept"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-onyx/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-porcelain">
                Illustrative Architectural Concept
              </span>
            </div>
          </CurtainReveal>
        </div>
      </div>
    </section>
  );
}
