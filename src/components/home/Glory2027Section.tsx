"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function Glory2027Section() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32 lg:py-36">
      {/* Subtle warm walnut radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(98,72,57,0.35),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <FadeIn>
              <span className="inline-block border border-champagne/40 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-champagne">
                {SITE_CONFIG.glory2027.badge}
              </span>
            </FadeIn>

            <MaskedHeading
              as="h2"
              className="mt-6 font-serif text-5xl font-light tracking-tight text-ivory sm:text-6xl lg:text-7xl"
            >
              {SITE_CONFIG.glory2027.title}
            </MaskedHeading>

            <MaskedHeading
              as="p"
              delay={0.12}
              className="mt-4 font-serif text-3xl font-light italic tracking-wide text-champagne sm:text-4xl lg:text-5xl"
            >
              {SITE_CONFIG.glory2027.headline}
            </MaskedHeading>
          </div>

          <div className="lg:col-span-4">
            <FadeIn delay={0.2}>
              <div className="mb-6 h-px w-16 bg-champagne/60" />
              <p className="text-base leading-relaxed text-ivory/80">
                {SITE_CONFIG.glory2027.description}
              </p>
              <Link
                href="/about#glory-2027"
                className="group mt-7 inline-flex items-center gap-3 border-b border-champagne pb-1.5 text-xs font-medium uppercase tracking-[0.22em] text-champagne transition hover:text-ivory"
              >
                Explore Our 2027 Target
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
