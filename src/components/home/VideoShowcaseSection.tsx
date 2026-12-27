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
    <section className="bg-onyx py-24 text-porcelain sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-porcelain/15 pb-10 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                04 — Executed Walkthroughs
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl tracking-[-0.02em] text-porcelain sm:text-5xl lg:text-[3.75rem]"
            >
              Spaces That Speak for Themselves.
            </MaskedHeading>
          </div>
          <FadeIn delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-limestone/70">
              Authentic walkthroughs of completed MAHAL INTERIOR LLP projects.
              Select any frame to open the fullscreen walkthrough.
            </p>
          </FadeIn>
        </div>

        {/* Desktop: 3 staggered portrait plates | Mobile: snap-scroll portrait cards */}
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {PROJECT_VIDEOS.map((project, index) => {
            const staggerOffsets = ["md:mt-0", "md:mt-14", "md:mt-6"][index];

            return (
              <div
                key={project.id}
                className={`w-[78vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none ${staggerOffsets}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open full walkthrough for ${project.title}`}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden border border-porcelain/15 bg-black">
                    <ViewportVideo
                      src={project.videoSource}
                      poster={project.thumbnail}
                      preload="metadata"
                      ariaLabel={project.title}
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/85 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                    <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-porcelain/35 bg-onyx/65 text-porcelain backdrop-blur-sm transition-all duration-300 group-hover:border-bronze group-hover:bg-bronze group-hover:text-porcelain">
                      <Play className="ml-0.5 h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-porcelain/70">
                        {project.category}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl leading-snug text-porcelain transition-transform duration-300 group-hover:translate-x-1">
                        {project.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-limestone/80 group-hover:text-porcelain">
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

        <FadeIn delay={0.15} className="mt-14 flex justify-center md:justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 border border-porcelain/35 bg-porcelain px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-onyx transition-colors duration-300 hover:bg-limestone"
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
