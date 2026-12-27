"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import {
  INTERACTIVE_SHOWCASE_CATEGORIES,
  ProjectVideoItem,
} from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function ServicesEditorialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectVideoItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const activeCategory = INTERACTIVE_SHOWCASE_CATEGORIES[activeIndex];

  return (
    <section className="bg-porcelain py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-onyx/15 pb-8 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-onyx">
                Architectural Disciplines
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
              className="inline-flex items-center gap-2 border-b border-onyx pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-onyx transition hover:opacity-75"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>

        {/* Interactive Category Selector + Live Project Video */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Category Buttons (Works on Desktop Click/Hover & Mobile Tap) */}
          <div className="divide-y divide-onyx/15 border-y border-onyx/15 lg:col-span-6">
            {INTERACTIVE_SHOWCASE_CATEGORIES.map((category, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-start justify-between gap-5 px-4 py-5 text-left transition-colors duration-300 sm:px-5 ${
                    isActive
                      ? "bg-onyx text-porcelain"
                      : "bg-porcelain text-onyx hover:bg-limestone"
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
                      {category.label}
                    </h3>
                    <p
                      className={`mt-1.5 max-w-md text-sm leading-relaxed ${
                        isActive ? "text-porcelain/90" : "text-espresso"
                      }`}
                    >
                      {category.description}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isActive
                        ? "border-porcelain bg-porcelain text-onyx"
                        : "border-onyx/25 text-onyx group-hover:border-onyx"
                    }`}
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Uniform Compact Video Preview Plate */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-[440px] border border-onyx/15 bg-limestone lg:ml-auto lg:mr-0">
              <button
                type="button"
                onClick={() => setModalProject(activeCategory.project)}
                aria-label={`Open full walkthrough for ${activeCategory.project.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-onyx text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full"
                  >
                    <ViewportVideo
                      src={activeCategory.project.videoSource}
                      poster={activeCategory.project.thumbnail}
                      priority
                      preload="auto"
                      ariaLabel={activeCategory.project.title}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm transition group-hover:bg-porcelain group-hover:text-onyx">
                  <Play className="ml-0.5 h-4 w-4" />
                </div>
              </button>

              <div className="flex items-center justify-between gap-4 bg-limestone px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-espresso">
                    {activeCategory.label}
                  </p>
                  <p className="mt-1 font-serif text-xl text-onyx sm:text-2xl">
                    {activeCategory.project.title}
                  </p>
                </div>
                <Link
                  href={`/services/${activeCategory.serviceSlug}`}
                  className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-onyx underline underline-offset-4 hover:opacity-75"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VideoWalkthroughModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
