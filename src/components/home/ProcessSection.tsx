"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/data/site";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-charcoal/10 bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <FadeIn>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              Our Process
            </p>
          </FadeIn>
          <MaskedHeading
            as="h2"
            className="mt-3 font-serif text-4xl font-light text-charcoal sm:text-5xl lg:text-[3.5rem]"
          >
            From Vision to Reality.
          </MaskedHeading>
          <FadeIn delay={0.1}>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              A structured six-stage architectural workflow designed to bring
              clarity, material precision, and lasting support to every
              commission.
            </p>
          </FadeIn>
        </div>

        {/* Connected Architectural Timeline */}
        <div className="relative mt-16">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-3.5 hidden h-px bg-charcoal/15 lg:block"
          >
            <div
              ref={lineRef}
              className="h-full origin-left bg-champagne"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <div className="grid grid-cols-1 gap-10 border-l border-charcoal/15 pl-6 sm:grid-cols-2 sm:border-l-0 sm:pl-0 lg:grid-cols-6 lg:gap-6">
            {SITE_CONFIG.process.map((stage, idx) => (
              <FadeIn
                key={stage.step}
                delay={idx * 0.07}
                className="relative pt-1 lg:pt-10"
              >
                {/* Architectural Node Marker */}
                <div className="absolute -left-[29px] top-2 h-2.5 w-2.5 border border-walnut bg-ivory sm:hidden" />
                <div className="mb-4 hidden h-2.5 w-2.5 border border-walnut bg-ivory lg:absolute lg:left-0 lg:top-2.5 lg:block" />

                <span className="text-xs font-medium tracking-[0.24em] text-champagne">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-light text-charcoal">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                  {stage.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
