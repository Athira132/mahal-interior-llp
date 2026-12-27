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
    <section className="border-t border-charcoal/10 bg-ivory py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
            Related Project Walkthrough
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
            {project.title}
          </h2>
          <div className="my-6 h-px w-14 bg-champagne" />
          <p className="text-base leading-relaxed text-charcoal/80">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-3 bg-charcoal px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-walnut"
            >
              <Play className="h-4 w-4" />
              Watch Full Walkthrough
            </button>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-charcoal/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:border-walnut hover:text-walnut"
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
            className="group relative aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-charcoal/15 bg-charcoal text-left"
          >
            <ViewportVideo
              src={project.videoSource}
              poster={project.thumbnail}
              preload="metadata"
              ariaLabel={project.title}
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-ivory/40 bg-charcoal/60 text-ivory backdrop-blur-sm transition group-hover:border-champagne group-hover:bg-champagne group-hover:text-charcoal">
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
    <div className="relative aspect-[9/16] w-full max-w-[380px] overflow-hidden border border-charcoal/10 bg-ivory">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 380px"
        className="object-cover"
      />
      {isIllustrative && (
        <span className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
          Illustrative Studio Concept
        </span>
      )}
    </div>
  );
}
