import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact MAHAL INTERIOR LLP | Kallachi, Nadapuram",
  description:
    "Contact MAHAL INTERIOR LLP in Nadapuram, Kallachi, Kozhikode. Call +91 90483 10317 or +91 88913 76317, email mahalgalery@gmail.com or book via WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="Contact Us"
        title="Let's Create Something Extraordinary."
        subtitle="Visit our studio in Nadapuram, Kallachi, Kozhikode, or reach out directly to discuss your residential or commercial interior project."
        image="/images/supplied/N5D4vzvV.webp"
        imageAlt="Dining room and backlit oval mirror vanity interior by MAHAL INTERIOR LLP"
      />

      <section id="consultation" className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              Studio Directory
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-onyx sm:text-4xl">
              {SITE_CONFIG.name}
            </h2>
            <div className="my-6 h-px w-14 bg-bronze" />

            <div className="space-y-6 text-sm text-espresso/85">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-onyx" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
                    Address
                  </p>
                  <p className="mt-1 text-base text-onyx">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-onyx" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
                    Phone Numbers
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {SITE_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.href}
                        className="text-base font-medium text-onyx transition hover:text-espresso"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-onyx" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
                    Email
                  </p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="mt-1 block text-base text-onyx transition hover:text-espresso"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-onyx px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-porcelain transition hover:bg-espresso"
              >
                <MessageCircle className="h-4 w-4 text-limestone" />
                WhatsApp Enquiry
              </a>

              <a
                href={SITE_CONFIG.social.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-onyx/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
              >
                Google Maps Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-onyx/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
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
                className="inline-flex items-center gap-2 border border-onyx/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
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
                className="inline-flex items-center gap-2 border border-onyx/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
                YouTube
              </a>
            </div>
          </div>

          {/* Right: Consultation Form */}
          <div className="border border-onyx/15 bg-limestone/40 p-6 sm:p-10 lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              Book a Consultation
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-onyx sm:text-4xl">
              Share Your Project Requirements
            </h2>
            <p className="mt-2 mb-8 text-sm text-espresso/75">
              Fill in your details below to send a formatted consultation
              enquiry directly to our team on WhatsApp.
            </p>

            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="border-t border-onyx/10 bg-limestone py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                Location
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-onyx">
                Visit Us in Nadapuram, Kallachi
              </h2>
            </div>
            <a
              href={SITE_CONFIG.social.googleBusiness}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-onyx pb-1 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-bronze hover:text-espresso"
            >
              Open Verified Google Business Location
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden border border-onyx/15 bg-porcelain">
            <iframe
              title="MAHAL INTERIOR LLP — Nadapuram, Kallachi, Kozhikode Location Map"
              src="https://maps.google.com/maps?q=11.6877345,75.6725224+(Mahal+interior+solutions,+Nadapuram,+Kallachi,+Keralam+673506)&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
