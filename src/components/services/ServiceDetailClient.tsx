"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { ProjectVideoItem } from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";

export function RelatedProjectWalkthrough({
  project,
}: {
  project: ProjectVideoItem;
}) {
  const [open, setOpen] = useState(false);

  return (
    <section className="border-t border-onyx/10 bg-limestone py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            Executed Project Walkthrough
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-onyx sm:text-4xl">
            {project.title}
          </h2>
          <div className="my-6 h-px w-14 bg-bronze" />
          <p className="text-base leading-relaxed text-espresso/85">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-3 bg-onyx px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-porcelain transition hover:bg-espresso"
            >
              <Play className="h-4 w-4" />
              Watch Full Walkthrough
            </button>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-onyx/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-porcelain"
            >
              All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Play ${project.title}`}
            className="group relative aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-onyx/15 bg-onyx text-left"
          >
            <ViewportVideo
              src={project.videoSource}
              poster={project.thumbnail}
              preload="metadata"
              ariaLabel={project.title}
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/65 via-transparent to-transparent" />
            <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm transition group-hover:border-bronze group-hover:bg-bronze">
              <Play className="ml-0.5 h-4 w-4" />
            </div>
          </button>
        </div>
      </div>

      <VideoWalkthroughModal
        project={open ? project : null}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}

export function ServiceSecondaryImage({
  src,
  alt,
  isIllustrative,
}: {
  src: string;
  alt: string;
  isIllustrative?: boolean;
}) {
  return (
    <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-onyx/10 bg-limestone">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 420px"
        className="object-cover"
      />
      {isIllustrative && (
        <span className="absolute bottom-3 left-3 bg-onyx/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-porcelain">
          Illustrative Architectural Concept
        </span>
      )}
    </div>
  );
}
