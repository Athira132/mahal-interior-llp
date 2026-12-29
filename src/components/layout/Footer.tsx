"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";

function CopyrightYear() {
  const year = React.useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026
  );
  return <>{year}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-bronze/20 bg-onyx text-porcelain">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-12 border-b border-porcelain/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <div className="relative h-16 w-40">
                <Image
                  src={SITE_CONFIG.logo}
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="160px"
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </Link>
            <p className="mt-6 font-serif text-2xl italic tracking-tight text-limestone sm:text-3xl">
              {SITE_CONFIG.secondaryTagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-porcelain/85">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-bronze">
              Studio
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-porcelain/75">
              <li>
                <Link href="/" className="transition hover:text-porcelain">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-porcelain">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-porcelain">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-porcelain">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-porcelain">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-bronze">
              Disciplines
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-porcelain/75">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition hover:text-porcelain"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-bronze">
              Showroom & Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-porcelain/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <div className="flex flex-col gap-1">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="transition hover:text-porcelain"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-bronze" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="transition hover:text-porcelain"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-porcelain/20 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-porcelain transition hover:border-bronze hover:text-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                Instagram
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-porcelain/20 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-porcelain transition hover:border-bronze hover:text-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                Facebook
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-porcelain/20 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-porcelain transition hover:border-bronze hover:text-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
                YouTube
              </a>
              <a
                href={SITE_CONFIG.social.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-porcelain/20 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-porcelain transition hover:border-bronze hover:text-limestone"
              >
                Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-porcelain/75 sm:flex-row sm:items-center">
          <p>
            © <CopyrightYear /> {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em] text-porcelain/70">
            Nadapuram • Kallachi • Kozhikode • Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
