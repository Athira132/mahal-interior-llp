"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";

export function ContactBannerSection() {
  return (
    <section className="relative overflow-hidden border-t border-charcoal/10 bg-ivory py-24 sm:py-32">
      {/* Subtle architectural background image with warm ivory wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/posters/dining-interior.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/90 to-ivory" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <FadeIn>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
            Begin Your Project
          </p>
        </FadeIn>

        <MaskedHeading
          as="h2"
          className="mt-4 font-serif text-4xl font-light leading-tight text-charcoal sm:text-6xl"
        >
          Let&apos;s Create Something Extraordinary.
        </MaskedHeading>

        <FadeIn delay={0.12}>
          <p className="mx-auto mt-5 max-w-xl text-base text-charcoal/75 sm:text-lg">
            Transform your space with {SITE_CONFIG.name}.
          </p>
        </FadeIn>

        <FadeIn
          delay={0.22}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact#consultation"
            className="group inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-walnut"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={SITE_CONFIG.phones[0].href}
            className="inline-flex items-center gap-2.5 border border-charcoal/30 bg-ivory/80 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:border-walnut hover:text-walnut"
          >
            <Phone className="h-4 w-4 text-walnut" />
            Call Us
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-walnut/40 bg-ivory/80 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-walnut transition-colors duration-300 hover:bg-walnut hover:text-ivory"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
