"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { resolveMediaUrl } from "@/data/projects";

interface ViewportVideoProps {
  src: string;
  poster: string;
  className?: string;
  preload?: "none" | "metadata" | "auto";
  priority?: boolean;
  ariaLabel?: string;
}

export function ViewportVideo({
  src,
  poster,
  className = "",
  preload = "metadata",
  priority = false,
  ariaLabel,
}: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [shouldLoad, setShouldLoad] = useState(priority);

  const resolvedSrc = resolveMediaUrl(src);
  const resolvedPoster = resolveMediaUrl(poster);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = videoRef.current;
          if (entry.isIntersecting) {
            if (!shouldLoad) setShouldLoad(true);
            if (video) {
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {
                  // Autoplay blocked by browser policy; poster remains visible
                });
              }
            }
          } else if (video && !video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.2, rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion, shouldLoad]);

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolvedPoster}
          alt={ariaLabel ?? "MAHAL INTERIOR LLP project preview"}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={shouldLoad ? resolvedSrc : undefined}
        poster={resolvedPoster}
        muted
        playsInline
        loop
        autoPlay={priority}
        preload={priority ? "auto" : preload}
        aria-label={ariaLabel}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
