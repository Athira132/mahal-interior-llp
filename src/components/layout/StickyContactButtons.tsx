"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export function StickyContactButtons() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with MAHAL INTERIOR LLP"
        title="WhatsApp Us"
        className="flex h-11 w-11 items-center justify-center border border-bronze/50 bg-onyx text-porcelain shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        <MessageCircle className="h-4.5 w-4.5 text-limestone" />
      </a>
      <a
        href={SITE_CONFIG.phones[0].href}
        aria-label={`Call MAHAL INTERIOR LLP at ${SITE_CONFIG.phones[0].display}`}
        title="Call Us"
        className="flex h-11 w-11 items-center justify-center border border-onyx/25 bg-porcelain text-onyx shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso hover:text-porcelain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
      >
        <Phone className="h-4.5 w-4.5" />
      </a>
    </div>
  );
}
