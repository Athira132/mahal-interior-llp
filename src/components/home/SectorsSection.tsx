"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
  ParallaxFrame,
} from "@/components/motion/ArchitecturalReveal";

export function SectorsSection() {
  return (
    <section className="border-b border-onyx/10 bg-limestone py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Architectural Concept Plate */}
          <div className="lg:col-span-7">
            <CurtainReveal>
              <ParallaxFrame offset={20} className="relative aspect-[16/10] w-full bg-porcelain">
                <Image
                  src="/images/concept/resort-hotel.jpg"
                  alt="Illustrative resort and hospitality interior architectural concept"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-onyx/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-porcelain">
                  Illustrative Architectural Concept
                </span>
              </ParallaxFrame>
            </CurtainReveal>
          </div>

          {/* Sectors Directory */}
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                05 — Residential & Commercial
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl tracking-[-0.02em] text-onyx sm:text-5xl"
            >
              Expertise Across Every Scale.
            </MaskedHeading>
            <FadeIn delay={0.1}>
              <p className="mt-4 text-sm leading-relaxed text-espresso/80 sm:text-base">
                From private residences to high-traffic hospitality and retail
                destinations, our engineering and design teams tailor every
                specification to its environment.
              </p>
            </FadeIn>

            <div className="mt-8 divide-y divide-onyx/15 border-y border-onyx/15">
              {SITE_CONFIG.sectors.map((sector, idx) => (
                <FadeIn
                  key={sector.name}
                  delay={0.05 * idx}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <h3 className="font-serif text-2xl text-onyx">
                    {sector.name}
                  </h3>
                  <p className="text-xs text-espresso/75 sm:text-right">
                    {sector.note}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
