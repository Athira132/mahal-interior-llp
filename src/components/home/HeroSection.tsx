"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { SITE_CONFIG } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ivory pt-24 pb-16 sm:pt-28 lg:min-h-[92vh] lg:pt-28 lg:pb-20">
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-charcoal/5 lg:block"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6 lg:pr-6">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut"
          >
            Nadapuram • Kallachi • Kozhikode
          </motion.p>

          <div className="mt-5 overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
              className="font-serif text-[2.75rem] font-light leading-[1.02] tracking-[-0.01em] text-charcoal sm:text-6xl xl:text-[4.75rem]"
            >
              {SITE_CONFIG.primaryTagline}
            </motion.h1>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="my-7 h-px w-20 origin-left bg-champagne"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="max-w-lg text-base leading-relaxed text-charcoal/80 sm:text-lg"
          >
            Premium residential and commercial interiors, thoughtfully designed
            and expertly crafted.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 bg-charcoal px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-walnut"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact#consultation"
              className="inline-flex items-center justify-center border border-charcoal/30 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:border-walnut hover:text-walnut"
            >
              Book a Consultation
            </Link>
          </motion.div>

          {/* Subtle Studio Footnote */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 hidden items-center gap-8 border-t border-charcoal/10 pt-6 text-xs text-charcoal/65 sm:flex"
          >
            <div>
              <span className="block font-serif text-xl text-charcoal">17+ Years</span>
              <span className="uppercase tracking-[0.16em]">Architectural Craft</span>
            </div>
            <div className="h-8 w-px bg-charcoal/15" />
            <div>
              <span className="block font-serif text-xl text-charcoal">200+ Annual</span>
              <span className="uppercase tracking-[0.16em]">Spaces Delivered</span>
            </div>
          </motion.div>
        </div>

        {/* Right Asymmetrical Portrait Video + Architectural Detail */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto flex max-w-md items-end justify-center lg:max-w-none lg:justify-end">
            {/* Main Portrait Project Video */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.5 }
              }
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: EASE }}
              className="relative aspect-[9/16] w-full max-w-[360px] overflow-hidden border border-charcoal/10 bg-charcoal shadow-sm sm:max-w-[390px] lg:w-[76%]"
            >
              <ViewportVideo
                src="/videos/dining-interior.mp4"
                poster="/images/posters/dining-interior.webp"
                priority
                preload="auto"
                ariaLabel="MAHAL INTERIOR LLP luxury dining and staircase interior walkthrough"
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent p-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
                  Completed Project
                </p>
                <p className="mt-1 font-serif text-lg font-light text-ivory">
                  Dining & Staircase Architecture
                </p>
              </div>
            </motion.div>

            {/* Complementary Overlapping Architectural Detail (Desktop) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease: EASE }}
              className="absolute -bottom-6 left-0 hidden w-48 overflow-hidden border-4 border-ivory bg-soft-white shadow-md xl:block"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/projects/modular-kitchen-2.webp"
                  alt="Warm cove ceiling lighting and walnut cabinetry detail by MAHAL INTERIOR LLP"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <div className="bg-soft-white px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-walnut">
                  Materiality
                </p>
                <p className="mt-0.5 text-xs text-charcoal/80">
                  Walnut, Marble & Cove Light
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
