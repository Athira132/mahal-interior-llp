"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Minimize2, Pause, Play, X } from "lucide-react";
import { ProjectVideoItem, resolveMediaUrl } from "@/data/projects";

interface VideoWalkthroughModalProps {
  project: ProjectVideoItem | null;
  onClose: () => void;
}

export function VideoWalkthroughModal({
  project,
  onClose,
}: VideoWalkthroughModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleFullscreen = async () => {
    const container = playerContainerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      await container.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/98 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden border border-ivory/15 bg-charcoal text-ivory shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close video walkthrough"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-ivory/25 bg-charcoal/80 text-ivory transition-colors hover:border-champagne hover:text-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Portrait Video Player */}
            <div
              ref={playerContainerRef}
              className="relative flex items-center justify-center bg-black md:col-span-6 lg:col-span-5"
            >
              <div className="relative aspect-[9/16] max-h-[75vh] w-full max-w-[400px]">
                <video
                  ref={videoRef}
                  src={resolveMediaUrl(project.videoSource)}
                  poster={resolveMediaUrl(project.thumbnail)}
                  autoPlay
                  loop
                  playsInline
                  controls={false}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover"
                />

                {/* Custom Accessible Video Controls */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
                    className="flex items-center gap-2 border border-ivory/30 bg-charcoal/70 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ivory transition hover:border-champagne hover:text-champagne"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Play
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={
                      isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                    }
                    className="flex h-8 w-8 items-center justify-center border border-ivory/30 bg-charcoal/70 text-ivory transition hover:border-champagne hover:text-champagne"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Project Editorial Details */}
            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.26em] text-champagne">
                  {project.category}
                </p>
                <h3
                  id="walkthrough-modal-title"
                  className="mt-3 font-serif text-3xl font-light leading-tight text-ivory md:text-4xl"
                >
                  {project.title}
                </h3>
                <div className="my-6 h-px w-16 bg-champagne/50" />
                <p className="text-sm leading-relaxed text-ivory/80 md:text-base">
                  {project.description}
                </p>

                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[0.22em] text-taupe">
                    Architectural Details
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-ivory/85"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-champagne" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ivory/10 pt-6">
                <a
                  href="/contact#consultation"
                  className="inline-flex items-center justify-center bg-champagne px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:bg-ivory"
                >
                  Book a Consultation
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center border border-ivory/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:border-champagne hover:text-champagne"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
