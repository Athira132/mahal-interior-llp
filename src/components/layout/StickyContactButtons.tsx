"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export function StickyContactButtons() {
  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-5 right-5 z-30 flex flex-col gap-3 sm:bottom-6 sm:right-6"
    >
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with MAHAL INTERIOR LLP"
        title="WhatsApp Us"
        className="flex h-12 w-12 items-center justify-center border border-champagne/40 bg-charcoal text-ivory shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-walnut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
      >
        <MessageCircle className="h-5 w-5 text-champagne" />
      </a>
      <a
        href={SITE_CONFIG.phones[0].href}
        aria-label={`Call MAHAL INTERIOR LLP at ${SITE_CONFIG.phones[0].display}`}
        title="Call Us"
        className="flex h-12 w-12 items-center justify-center border border-charcoal/20 bg-ivory text-charcoal shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-walnut hover:bg-walnut hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-walnut"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
