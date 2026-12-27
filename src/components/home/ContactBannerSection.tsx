"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function ContactBannerSection() {
  return (
    <section className="bg-porcelain py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <FadeIn>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            Begin Your Commission
          </p>
        </FadeIn>

        <MaskedHeading
          as="h2"
          className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-onyx sm:text-6xl"
        >
          Let&apos;s Create Something Extraordinary.
        </MaskedHeading>

        <FadeIn delay={0.12}>
          <p className="mx-auto mt-5 max-w-xl text-base text-espresso/80 sm:text-lg">
            Transform your space with {SITE_CONFIG.name}.
          </p>
        </FadeIn>

        <FadeIn
          delay={0.22}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact#consultation"
            className="group inline-flex items-center gap-3 bg-onyx px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-porcelain transition-colors duration-300 hover:bg-espresso"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={SITE_CONFIG.phones[0].href}
            className="inline-flex items-center gap-2.5 border border-onyx/30 bg-porcelain px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-onyx transition-colors duration-300 hover:border-onyx hover:bg-limestone"
          >
            <Phone className="h-4 w-4 text-bronze" />
            Call Us
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-espresso/40 bg-porcelain px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-espresso transition-colors duration-300 hover:bg-espresso hover:text-porcelain"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
