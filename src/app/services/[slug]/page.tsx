import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import {
  RelatedProjectWalkthrough,
  ServiceSecondaryImage,
} from "@/components/services/ServiceDetailClient";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { PROJECT_VIDEOS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.heroImage, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedProject = service.relatedProjectId
    ? PROJECT_VIDEOS.find((p) => p.id === service.relatedProjectId)
    : undefined;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: `${service.title} — ${SITE_CONFIG.name}`,
    description: service.fullDescription,
    provider: {
      "@type": "InteriorDesigner",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    areaServed: ["Nadapuram", "Kallachi", "Kozhikode", "Kerala"],
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <PageHero
        eyebrow="Specialized Service"
        title={service.title}
        subtitle={service.shortDescription}
        image={service.heroImage}
        imageAlt={`${service.title} by MAHAL INTERIOR LLP`}
        isIllustrative={service.heroImageIsIllustrative}
      />

      <section className="bg-porcelain py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-14">
          <div className="lg:col-span-7">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-bronze transition hover:text-onyx"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Services
            </Link>

            <h2 className="mt-6 font-serif text-3xl tracking-[-0.02em] text-onyx sm:text-4xl">
              Architectural Overview
            </h2>
            <div className="my-6 h-px w-14 bg-bronze" />
            <p className="text-base leading-relaxed text-espresso/85 sm:text-lg">
              {service.fullDescription}
            </p>

            <div className="mt-12">
              <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-bronze">
                Key Benefits
              </h3>
              <ul className="mt-5 divide-y divide-onyx/10 border-y border-onyx/10">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-4 py-4 text-base text-espresso/85"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact#consultation"
                className="group inline-flex items-center gap-3 bg-onyx px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-porcelain transition hover:bg-espresso"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
            <ServiceSecondaryImage
              src={service.secondaryImage}
              alt={`${service.title} detail`}
              isIllustrative={service.secondaryImageIsIllustrative}
            />
          </div>
        </div>
      </section>

      {relatedProject && <RelatedProjectWalkthrough project={relatedProject} />}

      <ContactBannerSection />
    </>
  );
}
