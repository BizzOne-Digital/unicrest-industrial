"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { iconMap } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Sticky category bar with scroll-spy highlighting. */
export function ServiceNavigation() {
  const [active, setActive] = useState<string>(services[0].slug);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keep the active pill visible on small screens.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    const list = listRef.current;
    if (el && list) list.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Product categories" className="sticky top-[72px] z-30 border-b border-forest/10 bg-white/95 shadow-[0_8px_24px_-16px_rgb(0_61_40/0.3)]">
      <div className="container-x">
        <ul ref={listRef} className="no-scrollbar flex gap-2 overflow-x-auto py-3 lg:justify-center">
          {services.map((s) => {
            const Icon = iconMap[s.icon];
            const isActive = active === s.slug;
            return (
              <li key={s.slug} data-slug={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300",
                    isActive ? "bg-forest text-white shadow-card" : "text-ink/70 hover:bg-mint hover:text-forest",
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-lime-bright" : "text-brand")} aria-hidden="true" />
                  {s.shortName}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
