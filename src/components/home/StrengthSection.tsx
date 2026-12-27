"use client";

import React from "react";
import { CountUp, FadeIn } from "@/components/motion/ArchitecturalReveal";
import { SITE_CONFIG } from "@/data/site";

export function StrengthSection() {
  const numericStats = SITE_CONFIG.stats.filter((s) => s.value !== null);
  const maintenanceStat = SITE_CONFIG.stats.find((s) => s.value === null);

  return (
    <section className="border-y border-porcelain/15 bg-onyx py-16 text-porcelain sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn className="mb-10 flex flex-col justify-between gap-4 border-b border-porcelain/20 pb-6 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-porcelain">
              Our Strength
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-porcelain sm:text-4xl">
              Discipline at Architectural Scale
            </h2>
          </div>
          <p className="max-w-xs text-xs font-medium uppercase tracking-[0.18em] text-porcelain/90">
            17+ years delivering residential and commercial spaces across Kerala
          </p>
        </FadeIn>

        {/* Single Horizontal 3-Column Row on Both Mobile & Desktop */}
        <div className="grid grid-cols-3 divide-x divide-porcelain/20 border-b border-porcelain/20 pb-8 lg:pb-10">
          {numericStats.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={idx * 0.06}
              className="px-2.5 first:pl-0 last:pr-0 sm:px-6 lg:px-10"
            >
              <p className="font-serif text-3xl leading-none tracking-tight text-porcelain sm:text-5xl lg:text-6xl">
                <CountUp target={stat.value!} suffix={stat.suffix} />
              </p>
              <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-porcelain sm:mt-4 sm:text-xs sm:tracking-[0.22em]">
                {stat.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-porcelain/85 sm:mt-1.5 sm:text-sm">
                {stat.sublabel}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Dedicated Maintenance Team Below the Statistics */}
        {maintenanceStat && (
          <FadeIn
            delay={0.18}
            className="flex flex-col justify-between gap-2 pt-7 sm:flex-row sm:items-baseline lg:pt-9"
          >
            <div>
              <p className="font-serif text-3xl tracking-tight text-porcelain sm:text-4xl">
                {maintenanceStat.textValue}{" "}
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-porcelain/90 sm:ml-2">
                  {maintenanceStat.label}
                </span>
              </p>
            </div>
            <p className="text-sm text-porcelain/85">
              {maintenanceStat.sublabel}
            </p>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
