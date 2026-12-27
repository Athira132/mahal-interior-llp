"use client";

import React from "react";
import { CountUp, FadeIn } from "@/components/motion/ArchitecturalReveal";
import { SITE_CONFIG } from "@/data/site";

export function StrengthSection() {
  return (
    <section className="border-t border-charcoal/10 bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <FadeIn className="mb-12 flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              Our Strength
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              Scale Built on Precision & Trust
            </h2>
          </div>
          <p className="max-w-sm text-xs uppercase tracking-[0.18em] text-charcoal/60">
            Serving Kozhikode & Kerala with disciplined execution
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 divide-y divide-charcoal/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={idx * 0.08}
              className={`py-8 sm:py-6 ${
                idx > 0 ? "lg:pl-8" : ""
              } ${idx < 3 ? "lg:pr-8" : ""}`}
            >
              <p className="font-serif text-5xl font-light tracking-tight text-walnut sm:text-6xl">
                {stat.value !== null ? (
                  <CountUp target={stat.value} suffix={stat.suffix} />
                ) : (
                  <span className="text-4xl sm:text-5xl">{stat.textValue}</span>
                )}
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-charcoal">
                {stat.label}
              </p>
              <p className="mt-1 text-sm text-charcoal/65">{stat.sublabel}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
