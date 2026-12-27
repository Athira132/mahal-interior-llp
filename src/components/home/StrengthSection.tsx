"use client";

import React from "react";
import { CountUp, FadeIn } from "@/components/motion/ArchitecturalReveal";
import { SITE_CONFIG } from "@/data/site";

export function StrengthSection() {
  const numericStats = SITE_CONFIG.stats.filter((s) => s.value !== null);
  const maintenanceStat = SITE_CONFIG.stats.find((s) => s.value === null);

  return (
    <section className="border-y border-onyx/10 bg-limestone py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn className="mb-10 flex flex-col justify-between gap-4 border-b border-onyx/15 pb-6 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-onyx">
              Our Strength
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-onyx sm:text-4xl">
              Discipline at Architectural Scale
            </h2>
          </div>
          <p className="max-w-xs text-xs font-medium uppercase tracking-[0.18em] text-espresso">
            17+ years delivering residential and commercial spaces across Kerala
          </p>
        </FadeIn>

        {/* Mobile & Tablet (< lg): 3 numeric stats in a single horizontal 3-column row + Maintenance below */}
        <div className="lg:hidden">
          <div className="grid grid-cols-3 divide-x divide-onyx/15 border-b border-onyx/15 pb-6">
            {numericStats.map((stat, idx) => (
              <FadeIn
                key={stat.label}
                delay={idx * 0.06}
                className={`px-2 first:pl-0 last:pr-0 sm:px-4`}
              >
                <p className="font-serif text-3xl leading-none tracking-tight text-espresso sm:text-5xl">
                  <CountUp target={stat.value!} suffix={stat.suffix} />
                </p>
                <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-onyx sm:text-xs sm:tracking-[0.2em]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-espresso sm:text-sm">
                  {stat.sublabel}
                </p>
              </FadeIn>
            ))}
          </div>

          {maintenanceStat && (
            <FadeIn delay={0.18} className="pt-6">
              <p className="font-serif text-3xl tracking-tight text-espresso sm:text-4xl">
                {maintenanceStat.textValue}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-onyx">
                {maintenanceStat.label}
              </p>
              <p className="mt-1 text-sm text-espresso">
                {maintenanceStat.sublabel}
              </p>
            </FadeIn>
          )}
        </div>

        {/* Desktop (lg+): Unchanged 4-column horizontal architectural ledger */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-onyx/15">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={idx * 0.08}
              className={`py-6 ${idx > 0 ? "lg:pl-8" : ""} ${
                idx < 3 ? "lg:pr-8" : ""
              }`}
            >
              <p className="font-serif text-6xl tracking-tight text-espresso">
                {stat.value !== null ? (
                  <CountUp target={stat.value} suffix={stat.suffix} />
                ) : (
                  <span className="text-5xl">{stat.textValue}</span>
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
