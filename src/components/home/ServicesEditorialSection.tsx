"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  CurtainReveal,
  FadeIn,
  MaskedHeading,
} from "@/components/motion/ArchitecturalReveal";

export function ServicesEditorialSection() {
  return (
    <section className="border-t border-charcoal/10 bg-soft-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-10 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
                Our Capabilities
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl font-light text-charcoal sm:text-5xl lg:text-[3.5rem]"
            >
              Crafted for Every Space.
            </MaskedHeading>
          </div>
          <FadeIn delay={0.1}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:border-walnut hover:text-walnut"
            >
              Explore All 7 Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>

        {/* Asymmetrical Editorial Gallery of 7 Services */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
          {SERVICES.map((service, index) => {
            // Varied architectural column spans for editorial rhythm (never uniform 3-col cards)
            const spanClasses = [
              "md:col-span-7",
              "md:col-span-5 md:mt-16",
              "md:col-span-5",
              "md:col-span-7 md:mt-12",
              "md:col-span-4",
              "md:col-span-4 md:mt-10",
              "md:col-span-4 md:mt-4",
            ][index];

            const aspectClasses = [
              "aspect-[4/3]",
              "aspect-[3/4]",
              "aspect-[3/4]",
              "aspect-[16/10]",
              "aspect-[3/4]",
              "aspect-[3/4]",
              "aspect-[3/4]",
            ][index];

            return (
              <div key={service.slug} className={spanClasses}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-walnut"
                >
                  <CurtainReveal delay={0.05 * (index % 3)}>
                    <div
                      className={`relative w-full overflow-hidden bg-ivory ${aspectClasses}`}
                    >
                      <Image
                        src={service.heroImage}
                        alt={`${service.title} by MAHAL INTERIOR LLP`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      {service.heroImageIsIllustrative && (
                        <span className="absolute bottom-3 left-3 bg-charcoal/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                          Illustrative Studio Concept
                        </span>
                      )}
                    </div>
                  </CurtainReveal>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-charcoal/10 pb-5">
                    <div>
                      <span className="text-[11px] font-medium tracking-[0.22em] text-champagne">
                        {service.number}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-light text-charcoal transition-colors duration-300 group-hover:text-walnut sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/70">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center border border-charcoal/20 text-charcoal transition-all duration-300 group-hover:border-walnut group-hover:bg-walnut group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
