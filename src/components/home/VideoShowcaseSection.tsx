"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { PROJECT_VIDEOS, ProjectVideoItem } from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function VideoShowcaseSection() {
  const [activeProject, setActiveProject] = useState<ProjectVideoItem | null>(
    null
  );

  return (
    <section className="border-t border-charcoal/10 bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-10 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
                Completed Walkthroughs
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl font-light text-charcoal sm:text-5xl lg:text-[3.5rem]"
            >
              Spaces That Speak for Themselves.
            </MaskedHeading>
          </div>
          <FadeIn delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
              Select any vertical walkthrough to experience our real executed
              interiors in full-screen detail.
            </p>
          </FadeIn>
        </div>

        {/* Desktop: 3 staggered portrait panels | Mobile: horizontal snap-scrolling portrait cards */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {PROJECT_VIDEOS.map((project, index) => {
            const staggerOffsets = ["md:mt-0", "md:mt-12", "md:mt-5"][index];

            return (
              <div
                key={project.id}
                className={`w-[78vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none ${staggerOffsets}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open full walkthrough for ${project.title}`}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-walnut"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden border border-charcoal/15 bg-charcoal">
                    <ViewportVideo
                      src={project.videoSource}
                      poster={project.thumbnail}
                      preload="metadata"
                      ariaLabel={project.title}
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Subtle gradient & play trigger */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-ivory/40 bg-charcoal/60 text-ivory backdrop-blur-sm transition-all duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-charcoal">
                      <Play className="ml-0.5 h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-champagne">
                        {project.category}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-light leading-snug text-ivory transition-transform duration-300 group-hover:translate-x-1">
                        {project.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/80 group-hover:text-champagne">
                        Watch Walkthrough
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* View All Projects CTA */}
        <FadeIn delay={0.15} className="mt-14 flex justify-center md:justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-walnut"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeIn>
      </div>

      <VideoWalkthroughModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
