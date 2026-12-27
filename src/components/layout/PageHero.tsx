"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  isIllustrative?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  isIllustrative = false,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-onyx/10 bg-limestone pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-14">
        <div className="lg:col-span-6">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze"
          >
            {eyebrow}
          </motion.p>
          <div className="mt-4 overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="font-serif text-4xl leading-[1.02] tracking-[-0.02em] text-onyx sm:text-6xl lg:text-[4.25rem]"
            >
              {title}
            </motion.h1>
          </div>
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="my-7 h-px w-16 origin-left bg-bronze"
          />
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="max-w-xl text-base leading-relaxed text-espresso/85 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        </div>

        <div className="lg:col-span-6">
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.4 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: EASE }}
            className="relative aspect-[16/10] w-full overflow-hidden border border-onyx/10 bg-porcelain"
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {isIllustrative && (
              <span className="absolute bottom-3 left-3 bg-onyx/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-porcelain">
                Illustrative Architectural Concept
              </span>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
