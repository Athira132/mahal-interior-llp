"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Film, Grid, Play, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryPhotoItem,
  PROJECT_VIDEOS,
  ProjectCategory,
  ProjectVideoItem,
} from "@/data/projects";
import { ViewportVideo } from "@/components/video/ViewportVideo";
import { VideoWalkthroughModal } from "@/components/video/VideoWalkthroughModal";

type ShowroomMode = "videos" | "photos";

export function ProjectsShowroomClient() {
  const [mode, setMode] = useState<ShowroomMode>("videos");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeVideo, setActiveVideo] = useState<ProjectVideoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos: GalleryPhotoItem[] =
    selectedCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const currentLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section className="bg-porcelain py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-onyx/15 pb-8 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Project Viewing Mode"
            className="inline-flex border border-onyx/20 bg-limestone p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "videos"}
              onClick={() => setMode("videos")}
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition ${
                mode === "videos"
                  ? "bg-onyx text-porcelain"
                  : "text-espresso/80 hover:text-onyx"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              Video Walkthroughs
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "photos"}
              onClick={() => setMode("photos")}
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition ${
                mode === "photos"
                  ? "bg-onyx text-porcelain"
                  : "text-espresso/80 hover:text-onyx"
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Photo Gallery
            </button>
          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-espresso/65">
            {mode === "videos"
              ? `${PROJECT_VIDEOS.length} Completed Walkthroughs`
              : `${filteredPhotos.length} Executed Frames`}
          </p>
        </div>

        {mode === "videos" && (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 md:gap-6">
            {PROJECT_VIDEOS.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveVideo(project)}
                  aria-label={`Open full walkthrough for ${project.title}`}
                  className="relative aspect-[4/5] w-full overflow-hidden border border-onyx/15 bg-onyx text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                >
                  <ViewportVideo
                    src={project.videoSource}
                    poster={project.thumbnail}
                    preload="metadata"
                    ariaLabel={project.title}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/75 via-transparent to-transparent" />
                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain backdrop-blur-sm transition group-hover:border-bronze group-hover:bg-bronze sm:right-4 sm:top-4 sm:h-10 sm:w-10">
                    <Play className="ml-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                </button>

                <div className="mt-3 border-b border-onyx/10 pb-3.5 sm:mt-4 sm:pb-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso sm:text-[11px] sm:tracking-[0.24em]">
                    {project.category}
                  </p>
                  <h2 className="mt-1 font-serif text-lg leading-snug text-onyx sm:text-2xl">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 hidden text-sm leading-relaxed text-espresso sm:line-clamp-2 sm:block">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {mode === "photos" && (
          <div className="mt-10">
            <div className="mb-10 flex flex-wrap gap-2.5">
              {GALLERY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                      active
                        ? "border-onyx bg-onyx text-porcelain"
                        : "border-onyx/20 bg-limestone text-espresso hover:border-onyx hover:text-onyx"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {filteredPhotos.map((photo, index) => (
                <div key={photo.id} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${photo.title} in fullscreen`}
                    className="group relative block w-full overflow-hidden border border-onyx/10 bg-limestone text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
                  >
                    <div
                      className={`relative w-full ${
                        photo.aspect === "tall"
                          ? "aspect-[9/16]"
                          : photo.aspect === "landscape"
                            ? "aspect-[4/3]"
                            : "aspect-[3/4]"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-porcelain/40 bg-onyx/65 text-porcelain opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-bronze">
                          {photo.category}
                        </p>
                        <p className="mt-1 font-serif text-xl text-porcelain">
                          {photo.title}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <VideoWalkthroughModal
        project={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <AnimatePresence>
        {currentLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxPhoto.title}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-onyx p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-porcelain/25 bg-onyx text-porcelain transition hover:border-bronze hover:text-limestone"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) %
                    filteredPhotos.length
                );
              }}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-porcelain/25 bg-onyx text-porcelain transition hover:border-bronze hover:text-limestone sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-porcelain/25 bg-onyx text-porcelain transition hover:border-bronze hover:text-limestone sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              className="relative flex max-h-[85vh] max-w-2xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`relative overflow-hidden border border-porcelain/15 bg-black ${
                  currentLightboxPhoto.aspect === "landscape"
                    ? "aspect-[4/3] w-[90vw] max-w-4xl"
                    : "aspect-[9/16] h-[72vh] max-h-[760px] w-auto"
                }`}
              >
                <Image
                  src={currentLightboxPhoto.src}
                  alt={currentLightboxPhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                  {currentLightboxPhoto.category}
                </p>
                <p className="mt-1 font-serif text-2xl text-porcelain">
                  {currentLightboxPhoto.title}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
