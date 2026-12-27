"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function ServicesEditorialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section className="bg-porcelain py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-onyx/15 pb-10 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                03 — Architectural Disciplines
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl tracking-[-0.02em] text-onyx sm:text-5xl lg:text-[3.75rem]"
            >
              Crafted for Every Space.
            </MaskedHeading>
          </div>
          <FadeIn delay={0.1}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-b border-onyx pb-1 text-xs font-medium uppercase tracking-[0.22em] text-onyx transition hover:border-bronze hover:text-espresso"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>

        {/* European Showroom Interactive Index + Large Plate */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Interactive Architectural Index */}
          <div className="divide-y divide-onyx/15 border-b border-onyx/15 lg:col-span-6">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="group"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    onFocus={() => setActiveIndex(index)}
                    className="flex items-start justify-between gap-6 py-5 transition-colors"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs font-medium tracking-[0.22em] transition-colors ${
                          isActive ? "text-bronze" : "text-onyx/40"
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl tracking-tight transition-colors sm:text-3xl ${
                            isActive
                              ? "text-onyx"
                              : "text-onyx/65 group-hover:text-onyx"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-espresso/70">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? "border-onyx bg-onyx text-porcelain"
                          : "border-onyx/20 text-onyx/60 group-hover:border-onyx group-hover:text-onyx"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right: Large Architectural Preview Plate (Sticky on Desktop) */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <Link
              href={`/services/${activeService.slug}`}
              className="group block overflow-hidden border border-onyx/10 bg-limestone"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  key={activeService.heroImage}
                  src={activeService.heroImage}
                  alt={`${activeService.title} — architectural concept`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {activeService.heroImageIsIllustrative && (
                  <span className="absolute bottom-3 left-3 bg-onyx/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-porcelain">
                    Illustrative Architectural Concept
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between bg-limestone px-6 py-5">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-bronze">
                    Discipline {activeService.number}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-onyx">
                    {activeService.title}
                  </p>
                </div>
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-espresso underline underline-offset-4">
                  Explore
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
