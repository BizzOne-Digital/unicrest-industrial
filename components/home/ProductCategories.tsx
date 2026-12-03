import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";

export function ProductCategories() {
  return (
    <section id="products" className="section-y bg-offwhite">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Offer"
          title="Everything Your Business Needs"
          description="Explore our comprehensive range of industrial and commercial supplies designed to support your everyday business operations."
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((s) => (
            <StaggerItem key={s.slug} className="h-full">
              <Link
                href={`/services#${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-lime hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-lightgray">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg leading-snug font-extrabold text-forest">{s.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.cardDescription}</p>
                  <span className="mt-5 flex items-center justify-between text-sm font-bold text-brand">
                    Explore Products
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-mint transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
