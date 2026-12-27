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
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-onyx pt-24 pb-12 text-porcelain sm:min-h-screen sm:pb-16 lg:pb-20">
      {/* Full-Width Immersive Architectural Photography */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/images/concept/living-room.jpg"
          alt="Contemporary luxury living room architecture for MAHAL INTERIOR LLP"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle shading for crisp white text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/45 to-onyx/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx/80 via-onyx/35 to-transparent" />
      </motion.div>

      {/* Architectural Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        {/* Left: Editorial Typography */}
        <div className="lg:col-span-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-wrap items-center gap-4 text-[11px] font-medium uppercase tracking-[0.26em] text-porcelain"
          >
            <span>Nadapuram • Kallachi • Kozhikode</span>
            <span className="h-px w-8 bg-porcelain/70" />
            <span>Est. 17+ Years</span>
          </motion.div>

          <div className="mt-5 overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className="font-serif text-[2.65rem] leading-[0.98] tracking-[-0.02em] text-porcelain sm:text-6xl lg:text-[5.25rem]"
            >
              {SITE_CONFIG.primaryTagline}
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-porcelain/95 sm:text-lg"
          >
            Premium residential and commercial interiors, thoughtfully designed
            and expertly crafted across Kerala.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 bg-porcelain px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-onyx transition-colors duration-300 hover:bg-limestone sm:px-7 sm:py-4"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact#consultation"
              className="inline-flex items-center justify-center border border-porcelain bg-onyx/55 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain backdrop-blur-sm transition-colors duration-300 hover:bg-porcelain hover:text-onyx sm:px-7 sm:py-4"
            >
              Book a Consultation
            </Link>
          </motion.div>
        </div>

        {/* Mobile Dedicated Portrait Video Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: EASE }}
          className="mt-2 flex items-end gap-4 lg:hidden"
        >
          <Link
            href="/projects"
            aria-label="Explore MAHAL INTERIOR LLP executed projects"
            className="relative block w-36 shrink-0 overflow-hidden border border-porcelain/35 bg-onyx shadow-xl sm:w-44"
          >
            <div className="relative aspect-[9/16] w-full">
              <ViewportVideo
                src="/videos/dining-interior.mp4"
                poster="/images/posters/dining-interior.webp"
                priority
                preload="auto"
                ariaLabel="MAHAL INTERIOR LLP executed dining and staircase walkthrough"
                className="h-full w-full"
              />
            </div>
          </Link>
          <div className="pb-1 pr-16 sm:pr-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-porcelain/90">
              Executed Project
            </p>
            <p className="mt-1 font-serif text-lg leading-snug text-porcelain">
              Dining & Staircase Walkthrough
            </p>
          </div>
        </motion.div>

        {/* Right: Real Executed Project Portrait Video (No Play Button Overlay) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
          className="hidden lg:col-span-4 lg:flex lg:justify-end"
        >
          <Link
            href="/projects"
            aria-label="Explore MAHAL INTERIOR LLP executed projects"
            className="group relative block w-56 overflow-hidden border border-porcelain/30 bg-onyx shadow-2xl"
          >
            <div className="relative aspect-[9/16] w-full">
              <ViewportVideo
                src="/videos/dining-interior.mp4"
                poster="/images/posters/dining-interior.webp"
                priority
                preload="auto"
                ariaLabel="MAHAL INTERIOR LLP executed dining and staircase walkthrough"
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-porcelain/85">
                  Executed Project
                </p>
                <p className="mt-1 font-serif text-base text-porcelain">
                  Dining & Staircase Walkthrough
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
