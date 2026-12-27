"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { HOMEPAGE_FEATURED_VIDEOS, ProjectVideoItem } from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function VideoShowcaseSection() {
  const [activeProject, setActiveProject] = useState<ProjectVideoItem | null>(
    null
  );

  return (
    <section className="bg-onyx py-20 text-porcelain sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-porcelain/20 pb-8 md:flex-row md:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-porcelain/85">
                Executed Walkthroughs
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
            <p className="max-w-sm text-sm leading-relaxed text-porcelain/85">
              Featured walkthroughs of completed MAHAL INTERIOR LLP projects.
              Select any frame to open the fullscreen walkthrough.
            </p>
          </FadeIn>
        </div>

        {/* Uniform Compact Grid: 3 equal columns on Desktop, stacked/3-col on Tablet/Mobile */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-5 lg:gap-8">
          {HOMEPAGE_FEATURED_VIDEOS.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Open full walkthrough for ${project.title}`}
                className="relative aspect-[4/5] w-full overflow-hidden border border-porcelain/20 bg-black text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-porcelain"
              >
                <ViewportVideo
                  src={project.videoSource}
                  poster={project.thumbnail}
                  preload="metadata"
                  ariaLabel={project.title}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/85 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm transition-all duration-300 group-hover:bg-porcelain group-hover:text-onyx sm:right-4 sm:top-4 sm:h-10 sm:w-10">
                  <Play className="ml-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-porcelain/80 sm:text-[10px] sm:tracking-[0.26em]">
                    {project.category}
                  </p>
                  <h3 className="mt-1 font-serif text-base leading-snug text-porcelain sm:text-xl">
                    {project.title}
                  </h3>
                </div>
              </button>
            </article>
          ))}
        </div>

        <FadeIn delay={0.15} className="mt-12 flex justify-center md:justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 border border-porcelain bg-porcelain px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-onyx transition-colors duration-300 hover:bg-limestone"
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
