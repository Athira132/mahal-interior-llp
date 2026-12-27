"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
} from "@/components/motion/ArchitecturalReveal";

export function SectorsSection() {
  return (
    <section className="border-t border-charcoal/10 bg-soft-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Large Architectural Composition */}
          <div className="lg:col-span-7">
            <CurtainReveal>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                <Image
                  src="/images/editorial/commercial-hospitality.jpg"
                  alt="Illustrative luxury hospitality and commercial interior architecture concept"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-charcoal/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
                  Illustrative Architectural Concept
                </span>
              </div>
            </CurtainReveal>
          </div>

          {/* Sectors Directory */}
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
                Residential & Commercial
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl font-light text-charcoal sm:text-5xl"
            >
              Expertise Across Every Scale.
            </MaskedHeading>
            <FadeIn delay={0.1}>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                From intimate private residences to large-scale commercial
                environments, our team adapts materiality, acoustics, and
                durability to each setting.
              </p>
            </FadeIn>

            <div className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {SITE_CONFIG.sectors.map((sector, idx) => (
                <FadeIn
                  key={sector.name}
                  delay={0.05 * idx}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <h3 className="font-serif text-2xl font-light text-charcoal">
                    {sector.name}
                  </h3>
                  <p className="text-xs text-charcoal/65 sm:text-right">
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
