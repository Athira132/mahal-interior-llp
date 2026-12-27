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
    <section className="border-t border-charcoal/10 bg-soft-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-6">
          <FadeIn>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              {SITE_CONFIG.vision.heading}
            </p>
          </FadeIn>
          <MaskedHeading
            as="h2"
            className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.75rem]"
          >
            {SITE_CONFIG.vision.statement}
          </MaskedHeading>
          <FadeIn delay={0.15}>
            <div className="my-7 h-px w-16 bg-champagne" />
            <p className="max-w-lg text-base leading-relaxed text-charcoal/75">
              Rooted in Nadapuram and Kallachi, Kozhikode, we pair enduring
              craftsmanship with disciplined execution to elevate interior
              architecture across every corner of Kerala.
            </p>
          </FadeIn>
        </div>

        <div className="lg:col-span-6">
          <CurtainReveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
              <Image
                src="/images/projects/modular-kitchen-2.webp"
                alt="Warm cove ceiling lighting and bespoke cabinetry by MAHAL INTERIOR LLP"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </CurtainReveal>
        </div>
      </div>
    </section>
  );
}
