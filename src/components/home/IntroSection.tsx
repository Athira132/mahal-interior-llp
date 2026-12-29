"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
  ParallaxFrame,
} from "@/components/motion/ArchitecturalReveal";

export function IntroSection() {
  return (
    <section className="bg-porcelain py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Oversized Editorial Narrative */}
          <div className="lg:col-span-5 lg:pt-8">
            <FadeIn>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-onyx">
                The Practice
              </p>
            </FadeIn>

            <MaskedHeading
              as="h2"
              className="mt-4 font-serif text-4xl leading-[1.04] tracking-[-0.02em] text-onyx sm:text-5xl lg:text-[3.75rem]"
            >
              Spaces Designed to Inspire.
            </MaskedHeading>

            <FadeIn delay={0.12}>
              <div className="my-8 h-px w-16 bg-bronze" />
              <p className="text-base leading-relaxed text-espresso sm:text-lg">
                With 17+ years of industry experience, MAHAL INTERIOR LLP is a
                trusted interior design company in Nadapuram, Kallachi,
                Kozhikode and Calicut, delivering bespoke residential and
                commercial interiors across Kerala.
              </p>
              <p className="mt-5 text-base leading-relaxed text-espresso sm:text-lg">
                From luxury homes, modular kitchens and apartments to resorts,
                hotels, hospitals and shopping malls, we transform spaces into
                enduring architectural experiences.
              </p>
            </FadeIn>

            <FadeIn delay={0.22} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 border border-onyx bg-onyx px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-porcelain transition-colors duration-300 hover:bg-espresso"
              >
                Discover Our Story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>

          {/* Right: Layered Architectural Composition */}
          <div className="relative lg:col-span-7">
            <CurtainReveal>
              <ParallaxFrame offset={24} className="relative aspect-[16/10] w-full bg-limestone">
                <Image
                  src="/images/supplied/qjiQuytg.webp"
                  alt="MAHAL INTERIOR LLP living room with fluted wall panelling and timber double doors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </CurtainReveal>

            {/* Inset Executed Frame (Desktop Only) */}
            <FadeIn
              delay={0.2}
              className="hidden lg:absolute lg:-bottom-12 lg:-left-10 lg:block lg:w-64 lg:border lg:border-onyx/10 lg:bg-porcelain lg:p-3 lg:shadow-xl"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-limestone">
                <Image
                  src="/images/posters/project-walkthrough-1.webp"
                  alt="Upholstered bedroom suite by MAHAL INTERIOR LLP"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
