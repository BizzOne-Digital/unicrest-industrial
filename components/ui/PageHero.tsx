import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./AnimatedSection";

/** Shared inner-page hero with image, green overlay and breadcrumbs. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  crumb: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-dark">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover object-[70%_center] lg:object-center" />
      {/* Mobile: solid tint for readability. Desktop: text sits on the image's built-in green curve. */}
      <div
        className="absolute inset-0 -z-10 bg-forest-dark/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-dark/80 lg:via-forest-dark/20 lg:via-40% lg:to-transparent lg:to-60%"
        aria-hidden="true"
      />
      <div className="container-x py-20 md:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-white/70">
            <li><Link href="/" className="hover:text-lime-bright">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
            <li aria-current="page" className="font-semibold text-lime-bright">{crumb}</li>
          </ol>
        </nav>
        <Reveal direction="left" className="mt-8 max-w-3xl lg:max-w-[560px]">
          {eyebrow && <p className="eyebrow text-lime-bright">{eyebrow}</p>}
          <h1 className="h-display mt-4 text-white">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        </Reveal>
      </div>
      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 48h1440V20C1100 52 700 0 0 30z" fill="currentColor" />
      </svg>
    </section>
  );
}
