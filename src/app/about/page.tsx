import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { StrengthSection } from "@/components/home/StrengthSection";
import { Glory2027Section } from "@/components/home/Glory2027Section";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { CurtainReveal, FadeIn, MaskedHeading } from "@/components/motion/ArchitecturalReveal";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us | 17+ Years of Interior Excellence in Kozhikode",
  description:
    "Discover MAHAL INTERIOR LLP — 17+ years of residential and commercial interior design, 200+ annual projects, 100+ skilled professionals, and dedicated maintenance support in Nadapuram, Kozhikode.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/about`,
  },
};

const PILLARS = [
  {
    number: "01",
    title: "Quality Craftsmanship",
    description:
      "Every joint, veneer edge, wardrobe hinge, and stone surface is executed with disciplined attention to longevity and tactile refinement.",
  },
  {
    number: "02",
    title: "Design Philosophy",
    description:
      "We balance warm architectural restraint with everyday functionality—creating calm, light-filled spaces tailored to Kerala living and commercial hospitality.",
  },
  {
    number: "03",
    title: "Professional Execution",
    description:
      "From 3D visualization to final site handover, our 100+ skilled workforce and project supervisors maintain clear schedules and clean site standards.",
  },
  {
    number: "04",
    title: "Maintenance Support",
    description:
      "Our relationship continues well after handover through a dedicated maintenance team committed to ongoing customer care.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MAHAL INTERIOR LLP"
        title="Seventeen Years of Architectural Craft."
        subtitle="Based in Nadapuram, Kallachi, Kozhikode, we deliver refined residential and commercial interiors across Kerala with precision and enduring care."
        image="/images/concept/commercial.jpg"
        imageAlt="Contemporary architectural interior gallery concept for MAHAL INTERIOR LLP"
        isIllustrative
      />

      {/* Company Introduction & Philosophy */}
      <section className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
          <div className="lg:col-span-6">
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                Who We Are
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl tracking-[-0.02em] text-onyx sm:text-5xl"
            >
              Spaces Built on Experience and Execution.
            </MaskedHeading>
            <FadeIn delay={0.12}>
              <div className="my-7 h-px w-16 bg-bronze" />
              <p className="text-base leading-relaxed text-espresso/85 sm:text-lg">
                With 17 years of industry experience, MAHAL INTERIOR LLP
                combines architectural sensibility, material knowledge, and
                in-house execution to deliver over 200 projects annually.
              </p>
              <p className="mt-5 text-base leading-relaxed text-espresso/75 sm:text-lg">
                Our portfolio spans private luxury homes and modern apartments
                as well as resorts, hotels, hospitals, and shopping malls—each
                space approached with respect for proportion, lighting, and
                long-term durability.
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="mt-8">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border border-onyx bg-onyx px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-porcelain transition hover:bg-espresso"
              >
                Explore Completed Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              <CurtainReveal className="col-span-6">
                <div className="relative aspect-[9/16] w-full overflow-hidden border border-onyx/10 bg-limestone">
                  <Image
                    src="/images/projects/luxury-bedroom-2.webp"
                    alt="Executed mirrored wardrobe and tailored bedroom drapery by MAHAL INTERIOR LLP"
                    fill
                    sizes="(max-width: 1024px) 48vw, 24vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-onyx/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-porcelain">
                    Executed Work
                  </span>
                </div>
              </CurtainReveal>
              <CurtainReveal delay={0.12} className="col-span-6 mt-8 sm:mt-12">
                <div className="relative aspect-[9/16] w-full overflow-hidden border border-onyx/10 bg-limestone">
                  <Image
                    src="/images/posters/modular-kitchen.webp"
                    alt="Executed contemporary handleless modular kitchen by MAHAL INTERIOR LLP"
                    fill
                    sizes="(max-width: 1024px) 48vw, 24vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-onyx/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-porcelain">
                    Executed Work
                  </span>
                </div>
              </CurtainReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-t border-onyx/10 bg-limestone py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl">
            <FadeIn>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                Our Approach
              </p>
            </FadeIn>
            <MaskedHeading
              as="h2"
              className="mt-3 font-serif text-4xl tracking-[-0.02em] text-onyx sm:text-5xl"
            >
              Craftsmanship, Workforce & Care.
            </MaskedHeading>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-onyx/15 pt-12 md:grid-cols-2 lg:gap-14">
            {PILLARS.map((pillar, idx) => (
              <FadeIn key={pillar.number} delay={idx * 0.08}>
                <span className="text-xs font-medium tracking-[0.24em] text-bronze">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-serif text-3xl text-onyx">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-espresso/80">
                  {pillar.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <StrengthSection />

      {/* Company Vision */}
      <section className="border-t border-onyx/10 bg-porcelain py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <FadeIn>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              {SITE_CONFIG.vision.heading}
            </p>
          </FadeIn>
          <MaskedHeading
            as="h2"
            className="mt-4 font-serif text-4xl leading-tight tracking-[-0.02em] text-onyx sm:text-6xl"
          >
            {SITE_CONFIG.vision.statement}
          </MaskedHeading>
          <FadeIn delay={0.15}>
            <div className="mx-auto my-7 h-px w-16 bg-bronze" />
            <p className="text-base leading-relaxed text-espresso/80 sm:text-lg">
              {SITE_CONFIG.secondaryTagline}
            </p>
          </FadeIn>
        </div>
      </section>

      <div id="glory-2027">
        <Glory2027Section />
      </div>

      <ContactBannerSection />
    </>
  );
}
