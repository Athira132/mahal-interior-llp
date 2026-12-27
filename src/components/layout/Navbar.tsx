"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          overDarkHero
            ? "border-b border-porcelain/15 bg-gradient-to-b from-onyx/75 via-onyx/40 to-transparent text-porcelain"
            : "border-b border-onyx/10 bg-porcelain/95 text-onyx backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:h-22 sm:px-8 lg:px-14">
          {/* Official Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label={`${SITE_CONFIG.name} Home`}
            className="relative z-50 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
          >
            <div className="relative h-12 w-36 sm:h-14 sm:w-44 lg:h-15 lg:w-48">
              <Image
                src={SITE_CONFIG.logo}
                alt={SITE_CONFIG.name}
                fill
                priority
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 192px"
                className={`object-contain object-left transition-all duration-300 ${
                  overDarkHero ? "brightness-0 invert" : ""
                }`}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                    overDarkHero
                      ? isActive
                        ? "text-porcelain"
                        : "text-porcelain/75 hover:text-porcelain"
                      : isActive
                        ? "text-espresso"
                        : "text-onyx/70 hover:text-onyx"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px ${
                        overDarkHero ? "bg-porcelain" : "bg-bronze"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact#consultation"
              className={`hidden items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 lg:inline-flex ${
                overDarkHero
                  ? "border-porcelain/45 bg-porcelain/10 text-porcelain backdrop-blur-sm hover:border-porcelain hover:bg-porcelain hover:text-onyx"
                  : "border-onyx bg-onyx text-porcelain hover:border-espresso hover:bg-espresso"
              }`}
            >
              Enquire Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`relative z-50 flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
                overDarkHero
                  ? "border-porcelain/35 text-porcelain hover:border-porcelain"
                  : "border-onyx/25 text-onyx hover:border-onyx"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-porcelain px-6 pb-10 pt-28 text-onyx lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, index) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-baseline justify-between border-b border-onyx/10 pb-3 font-serif text-3xl tracking-tight transition-colors ${
                        isActive ? "text-bronze" : "text-onyx"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-onyx/40">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-onyx/15 pt-6">
              <Link
                href="/contact#consultation"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-onyx py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-porcelain"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-col gap-1 text-xs text-onyx/70">
                <span>{SITE_CONFIG.address}</span>
                <a
                  href={SITE_CONFIG.phones[0].href}
                  className="font-medium text-espresso"
                >
                  {SITE_CONFIG.phones[0].display}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
