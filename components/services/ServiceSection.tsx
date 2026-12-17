import Image from "next/image";
import type { Service } from "@/data/services";
import { iconMap } from "@/lib/icons";
import { cn, quoteHref } from "@/lib/utils";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "./ProductCard";

/** Per-category theme so each section has its own identity within the brand. */
const themes = [
  { bg: "bg-white", pattern: "bg-dots", dark: false },
  { bg: "bg-mint", pattern: "bg-grid-pattern", dark: false },
  { bg: "bg-offwhite", pattern: "", dark: false },
  { bg: "bg-forest-gradient", pattern: "bg-grid-pattern opacity-30", dark: true },
  { bg: "bg-white", pattern: "bg-grid-pattern", dark: false },
];

export function ServiceSection({ service, index }: { service: Service; index: number }) {
  const theme = themes[index % themes.length];
  const reversed = index % 2 === 1;
  const Icon = iconMap[service.icon];
  const num = String(index + 1).padStart(2, "0");
  const hasSpecs = service.products.some((p) => p.specs?.length);

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className={cn("section-y relative isolate scroll-mt-36 overflow-hidden", theme.bg)}
    >
      {theme.pattern && (
        <div
          className={cn("absolute inset-y-0 -z-10 w-1/2", theme.pattern, reversed ? "left-0" : "right-0", "[mask-image:linear-gradient(to_bottom,black,transparent)]")}
          aria-hidden="true"
        />
      )}
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction={reversed ? "right" : "left"} className={cn("relative", reversed && "lg:order-2")}>
            <div className={cn("absolute -bottom-5 h-[70%] w-[70%] rounded-3xl", theme.dark ? "bg-lime/30" : "bg-lime-gradient", reversed ? "-left-5" : "-right-5")} aria-hidden="true" />
            <div className="relative aspect-[7/5] overflow-hidden rounded-3xl shadow-lift">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 to-transparent" aria-hidden="true" />
              <span className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-forest shadow-card">
                <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                {service.shortName}
              </span>
            </div>
          </Reveal>

          <Reveal direction={reversed ? "left" : "right"}>
            <div className="flex items-center gap-4">
              <span className={cn("font-display text-5xl font-extrabold", theme.dark ? "text-lime-bright/40" : "text-forest/10")}>{num}</span>
              <p className={cn("eyebrow", theme.dark && "text-lime-bright")}>{service.name}</p>
            </div>
            <h2 id={`${service.slug}-title`} className={cn("h-section mt-3", theme.dark && "text-white")}>
              {service.heading}
            </h2>
            <p className={cn("mt-5 text-lg leading-relaxed", theme.dark ? "text-white/80" : "text-muted")}>{service.description}</p>
            <Button
              href={quoteHref(service.slug)}
              variant={theme.dark ? "lime" : "primary"}
              arrow
              className="mt-8 text-left"
            >
              {service.cta}
            </Button>
          </Reveal>
        </div>

        <div className="mt-14">
          <h3 className={cn("font-display text-lg font-bold", theme.dark && "text-white")}>
            What we offer
          </h3>
          <Stagger
            className={cn(
              "mt-5 grid gap-4",
              hasSpecs ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
            )}
          >
            {service.products.map((p) => (
              <StaggerItem key={p.name} className="h-full">
                <ProductCard product={p} icon={service.icon} dark={theme.dark} />
              </StaggerItem>
            ))}
          </Stagger>

          {service.tables?.map((t) => (
            <Reveal key={t.title} className="mt-12">
              <h3 className={cn("font-display text-lg font-bold", theme.dark && "text-white")}>{t.title}</h3>
              {t.intro && <p className={cn("mt-2 max-w-3xl text-sm", theme.dark ? "text-white/75" : "text-muted")}>{t.intro}</p>}
              <div className="mt-5 overflow-x-auto rounded-2xl border border-forest/10 bg-white shadow-card">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-forest text-white">
                    <tr>
                      {t.columns.map((c) => (
                        <th key={c} scope="col" className="px-5 py-3.5 font-semibold">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest/10">
                    {t.rows.map((r) => (
                      <tr key={r[0]} className="even:bg-mint/60">
                        {r.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="px-5 py-3.5 font-semibold text-ink">{cell}</th>
                          ) : (
                            <td key={i} className="px-5 py-3.5 text-muted">{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {t.note && <p className={cn("mt-3 text-xs", theme.dark ? "text-white/60" : "text-muted")}>{t.note}</p>}
            </Reveal>
          ))}

          <p className={cn("mt-5 text-xs", theme.dark ? "text-white/60" : "text-muted")}>
            {service.note ?? "Product availability and specifications vary. Contact us to confirm options for your requirements."}
          </p>
        </div>
      </div>
    </section>
  );
}
