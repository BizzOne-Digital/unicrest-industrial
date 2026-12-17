import Image from "next/image";
import type { Product } from "@/data/services";
import { iconMap } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * Product tile: photo + name (+ optional description).
 * Falls back to a branded icon tile until the client supplies a photo.
 */
export function ProductCard({ product, icon, dark = false }: { product: Product; icon: string; dark?: boolean }) {
  const Icon = iconMap[icon];
  return (
    <div
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1",
        dark
          ? "border-white/10 bg-white/5 hover:border-lime/60"
          : "border-forest/10 bg-white shadow-card hover:border-brand/40 hover:shadow-lift",
      )}
    >
      <div className={cn("relative aspect-square overflow-hidden", dark ? "bg-white/10" : "bg-lightgray")}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={cn("bg-dots grid h-full w-full place-items-center", dark ? "opacity-90" : "")}>
            <span
              className={cn(
                "grid h-16 w-16 place-items-center rounded-2xl transition-colors duration-300",
                dark ? "bg-white/10 text-lime-bright" : "bg-mint text-brand group-hover:bg-brand group-hover:text-white",
              )}
            >
              <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h4 className={cn("font-display text-[0.95rem] leading-snug font-bold", dark ? "text-white" : "text-ink")}>
          {product.name}
        </h4>
        {product.subtitle && (
          <p className={cn("mt-1 text-xs font-semibold tracking-wide", dark ? "text-lime-bright" : "text-brand")}>{product.subtitle}</p>
        )}
        {product.description && (
          <p className={cn("mt-1.5 text-sm leading-relaxed", dark ? "text-white/70" : "text-muted")}>{product.description}</p>
        )}
        {product.specs && (
          <dl className={cn("mt-3 divide-y rounded-lg border text-xs", dark ? "divide-white/10 border-white/10" : "divide-forest/10 border-forest/10")}>
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between gap-3 px-3 py-2">
                <dt className={cn("font-semibold", dark ? "text-white" : "text-ink")}>{s.label}</dt>
                <dd className={cn("text-right", dark ? "text-white/75" : "text-muted")}>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
