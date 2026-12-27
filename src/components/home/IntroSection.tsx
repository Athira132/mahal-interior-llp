"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
} from "@/components/motion/ArchitecturalReveal";

export function IntroSection() {
  return (
    <section className="border-t border-charcoal/10 bg-soft-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Editorial Image Composition */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
            <CurtainReveal className="col-span-7">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-ivory">
                <Image
                  src="/images/posters/luxury-bedroom.webp"
                  alt="Luxury bedroom interior with upholstered bed and ambient lighting by MAHAL INTERIOR LLP"
                  fill
                  sizes="(max-width: 1024px) 55vw, 28vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CurtainReveal>
            <CurtainReveal delay={0.15} className="col-span-5 pb-6 sm:pb-10">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-ivory">
                <Image
                  src="/images/projects/dining-interior-2.webp"
                  alt="Marble-finish dining table and warm walnut framing detail"
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </CurtainReveal>
          </div>
        </div>

        {/* Editorial Narrative */}
        <div className="lg:col-span-6 lg:pl-6">
          <FadeIn>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              About The Studio
            </p>
          </FadeIn>

          <MaskedHeading
            as="h2"
            className="mt-4 font-serif text-4xl font-light leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.5rem]"
          >
            Spaces Designed to Inspire.
          </MaskedHeading>

          <FadeIn delay={0.15}>
            <div className="my-7 h-px w-16 bg-champagne" />
            <p className="text-base leading-relaxed text-charcoal/80 sm:text-lg">
              With 17 years of industry experience, MAHAL INTERIOR LLP delivers
              premium residential and commercial interior solutions, combining
              innovative design, quality craftsmanship and professional
              execution.
            </p>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              From luxury homes and apartments to resorts, hotels, hospitals and
              shopping malls, we transform spaces into exceptional experiences.
            </p>
          </FadeIn>

          <FadeIn delay={0.25} className="mt-9">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 border border-charcoal px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-ivory"
            >
              Discover Our Story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
