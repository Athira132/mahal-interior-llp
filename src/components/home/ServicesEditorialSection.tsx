"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Play } from "lucide-react";
import {
  INTERACTIVE_SHOWCASE_CATEGORIES,
  ProjectVideoItem,
} from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function ServicesEditorialSection() {
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const [modalProject, setModalProject] = useState<ProjectVideoItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const activeDesktopCategory = INTERACTIVE_SHOWCASE_CATEGORIES[desktopIndex];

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

        {/* MOBILE (< lg): Interactive Accordion with Inline Video Directly Below Selected Heading */}
        <div className="mt-8 divide-y divide-onyx/15 border-y border-onyx/15 lg:hidden">
          {INTERACTIVE_SHOWCASE_CATEGORIES.map((category, index) => {
            const isExpanded = mobileOpenIndex === index;
            return (
              <div key={category.id} className="bg-porcelain">
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpenIndex((prev) => (prev === index ? null : index))
                  }
                  aria-expanded={isExpanded}
                  className={`flex w-full items-center justify-between gap-4 px-3 py-4.5 text-left transition-colors duration-300 ${
                    isExpanded ? "bg-onyx text-porcelain" : "bg-porcelain text-onyx"
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight">
                      {category.label}
                    </h3>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isExpanded ? "text-porcelain/90" : "text-espresso"
                      }`}
                    >
                      {category.description}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isExpanded ? "rotate-180 text-porcelain" : "text-onyx"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden bg-limestone"
                    >
                      <div className="p-4">
                        <button
                          type="button"
                          onClick={() => setModalProject(category.project)}
                          aria-label={`Open full walkthrough for ${category.project.title}`}
                          className="relative block aspect-[4/5] w-full overflow-hidden border border-onyx/15 bg-onyx text-left"
                        >
                          <ViewportVideo
                            src={category.project.videoSource}
                            poster={category.project.thumbnail}
                            priority
                            preload="auto"
                            ariaLabel={category.project.title}
                            className="h-full w-full"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/75 via-transparent to-transparent" />
                          <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm">
                            <Play className="ml-0.5 h-3.5 w-3.5" />
                          </div>
                        </button>

                        <div className="mt-3 flex items-center justify-between gap-4">
                          <p className="font-serif text-lg text-onyx">
                            {category.project.title}
                          </p>
                          <Link
                            href={`/services/${category.serviceSlug}`}
                            className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-onyx underline underline-offset-4"
                          >
                            Explore
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* DESKTOP (lg+): Unchanged Interactive Category Index + Sticky Right Video Plate */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="divide-y divide-onyx/15 border-y border-onyx/15 lg:col-span-6">
            {INTERACTIVE_SHOWCASE_CATEGORIES.map((category, index) => {
              const isActive = index === desktopIndex;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setDesktopIndex(index)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-start justify-between gap-5 px-5 py-5 text-left transition-colors duration-300 ${
                    isActive
                      ? "bg-onyx text-porcelain"
                      : "bg-porcelain text-onyx hover:bg-limestone"
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-3xl tracking-tight">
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

          <div className="lg:col-span-6">
            <div className="ml-auto w-full max-w-[440px] border border-onyx/15 bg-limestone">
              <button
                type="button"
                onClick={() => setModalProject(activeDesktopCategory.project)}
                aria-label={`Open full walkthrough for ${activeDesktopCategory.project.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-onyx text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDesktopCategory.id}
                    initial={prefersReducedMotion ? false : { opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full"
                  >
                    <ViewportVideo
                      src={activeDesktopCategory.project.videoSource}
                      poster={activeDesktopCategory.project.thumbnail}
                      priority
                      preload="auto"
                      ariaLabel={activeDesktopCategory.project.title}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm transition group-hover:bg-porcelain group-hover:text-onyx">
                  <Play className="ml-0.5 h-4 w-4" />
                </div>
              </button>

              <div className="flex items-center justify-between gap-4 bg-limestone px-6 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-espresso">
                    {activeDesktopCategory.label}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-onyx">
                    {activeDesktopCategory.project.title}
                  </p>
                </div>
                <Link
                  href={`/services/${activeDesktopCategory.serviceSlug}`}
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
