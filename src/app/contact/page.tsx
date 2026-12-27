import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | Book an Interior Consultation in Kozhikode",
  description:
    "Contact MAHAL INTERIOR LLP in Nadapuram, Kallachi, Kozhikode, Kerala. Call +91 90483 10317 or +91 88913 76317, email mahalgalery@gmail.com, or book a WhatsApp consultation.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Create Something Extraordinary."
        subtitle="Visit our studio in Nadapuram, Kallachi, Kozhikode, or reach out directly to discuss your residential or commercial interior project."
        image="/images/projects/dining-interior-2.webp"
        imageAlt="MAHAL INTERIOR LLP marble dining interior detail"
      />

      <section id="consultation" className="bg-soft-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              Studio Directory
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              {SITE_CONFIG.name}
            </h2>
            <div className="my-6 h-px w-14 bg-champagne" />

            <div className="space-y-6 text-sm text-charcoal/80">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal/55">
                    Address
                  </p>
                  <p className="mt-1 text-base text-charcoal">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal/55">
                    Phone Numbers
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {SITE_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.href}
                        className="text-base font-medium text-charcoal transition hover:text-walnut"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal/55">
                    Email
                  </p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="mt-1 block text-base text-charcoal transition hover:text-walnut"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-walnut px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-charcoal"
              >
                <MessageCircle className="h-4 w-4 text-champagne" />
                WhatsApp Enquiry
              </a>

              <a
                href={SITE_CONFIG.social.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-charcoal/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:border-walnut hover:text-walnut"
              >
                Google Maps Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-charcoal/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:border-walnut hover:text-walnut"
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
            </div>
          </div>

          {/* Right: Consultation Form */}
          <div className="border border-charcoal/15 bg-soft-white p-6 sm:p-10 lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
              Book a Consultation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              Share Your Project Requirements
            </h2>
            <p className="mt-2 mb-8 text-sm text-charcoal/70">
              Fill in your details below to send a formatted consultation
              enquiry directly to our team on WhatsApp.
            </p>

            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="border-t border-charcoal/10 bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-walnut">
                Location
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-charcoal">
                Visit Us in Nadapuram, Kallachi
              </h2>
            </div>
            <a
              href={SITE_CONFIG.social.googleBusiness}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-medium uppercase tracking-[0.2em] text-charcoal transition hover:border-walnut hover:text-walnut"
            >
              Open Verified Google Business Location
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden border border-charcoal/15 bg-soft-white">
            <iframe
              title="MAHAL INTERIOR LLP — Nadapuram, Kallachi, Kozhikode Location Map"
              src="https://maps.google.com/maps?q=Nadapuram,+Kallachi,+Kozhikode,+Kerala,+India&t=&z=14&ie=UTF8&iwloc=&output=embed"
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
