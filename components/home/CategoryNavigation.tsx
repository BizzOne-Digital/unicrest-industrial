import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { iconMap } from "@/lib/icons";

export function CategoryNavigation() {
  return (
    <section id="categories" aria-label="Product categories" className="relative z-10 -mt-10 md:-mt-12">
      <div className="container-x">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-2xl bg-white p-3 shadow-lift lg:grid lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-forest/10 lg:overflow-visible">
          {services.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <li key={s.slug} className="min-w-[220px] shrink-0 snap-start lg:min-w-0">
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full items-center gap-3.5 rounded-xl px-4 py-4 transition-colors hover:bg-mint"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mint text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm leading-tight font-bold text-ink">{s.shortName}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-brand opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
