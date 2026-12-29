import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-porcelain px-5 pt-28 pb-20 text-center sm:px-8">
      <div className="max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-onyx">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-[-0.02em] text-onyx sm:text-6xl">
          Space Not Found.
        </h1>
        <div className="mx-auto my-7 h-px w-16 bg-onyx" />
        <p className="text-base leading-relaxed text-espresso">
          The page you are looking for may have moved. Explore our interior
          services, completed project walkthroughs, or connect with our studio
          in Nadapuram, Kozhikode.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-onyx px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-porcelain transition hover:bg-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center border border-onyx/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-onyx transition hover:border-onyx hover:bg-limestone"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
