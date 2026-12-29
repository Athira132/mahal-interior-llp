import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { CurtainReveal, FadeIn } from "@/components/motion/ArchitecturalReveal";

export const metadata: Metadata = {
  title: "Interior Design Services in Kozhikode | MAHAL",
  description:
    "Explore MAHAL INTERIOR LLP services in Nadapuram & Kozhikode: modular kitchens, bedroom interiors, 3D design, curtains, handrails and false ceilings.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <PageHero
        eyebrow="Our Services"
        title="Crafted for Every Space."
        subtitle="Seven specialized architectural and interior disciplines executed under one roof—from 3D visualization to bespoke cabinetry, drapery, handrails, and ceilings."
        image="/images/supplied/BzU6LQLb.webp"
        imageAlt="Open-plan living room and modular kitchen crafted by MAHAL INTERIOR LLP"
      />

      <section className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] space-y-24 px-5 sm:px-8 lg:space-y-32 lg:px-14">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 items-center gap-10 border-b border-onyx/10 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:pb-24"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <CurtainReveal>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden border border-onyx/10 bg-limestone"
                    >
                      <Image
                        src={service.heroImage}
                        alt={`${service.title} by MAHAL INTERIOR LLP`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      {service.heroImageIsIllustrative && (
                        <span className="absolute bottom-3 left-3 bg-onyx/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-porcelain">
                          Illustrative Architectural Concept
                        </span>
                      )}
                    </Link>
                  </CurtainReveal>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                  }`}
                >
                  <FadeIn>
                    <h2 className="font-serif text-4xl tracking-[-0.02em] text-onyx sm:text-5xl">
                      {service.title}
                    </h2>
                    <div className="my-6 h-px w-14 bg-onyx" />
                    <p className="text-base leading-relaxed text-espresso sm:text-lg">
                      {service.fullDescription}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-espresso/80"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-bronze" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-3 bg-onyx px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-porcelain transition hover:bg-espresso"
                      >
                        Explore {service.title}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link
                        href="/contact#consultation"
                        className="inline-flex items-center border border-onyx/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
                      >
                        Enquire
                      </Link>
                    </div>
                  </FadeIn>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ContactBannerSection />
    </>
  );
}
