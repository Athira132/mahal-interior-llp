"use client";

import React from "react";
import { CountUp, FadeIn } from "@/components/motion/ArchitecturalReveal";
import { SITE_CONFIG } from "@/data/site";

export function StrengthSection() {
  return (
    <section className="border-y border-onyx/10 bg-limestone py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn className="mb-14 flex flex-col justify-between gap-4 border-b border-onyx/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-onyx">
              02 — Our Strength
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-onyx sm:text-4xl">
              Discipline at Architectural Scale
            </h2>
          </div>
          <p className="max-w-xs text-xs font-medium uppercase tracking-[0.18em] text-espresso">
            17+ years delivering residential and commercial spaces across Kerala
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 divide-y divide-onyx/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={idx * 0.08}
              className={`py-8 sm:py-6 ${
                idx > 0 ? "lg:pl-8" : ""
              } ${idx < 3 ? "lg:pr-8" : ""}`}
            >
              <p className="font-serif text-5xl tracking-tight text-espresso sm:text-6xl">
                {stat.value !== null ? (
                  <CountUp target={stat.value} suffix={stat.suffix} />
                ) : (
                  <span className="text-4xl sm:text-5xl">{stat.textValue}</span>
                )}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-onyx">
                {stat.label}
              </p>
              <p className="mt-1.5 text-sm text-espresso">{stat.sublabel}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
