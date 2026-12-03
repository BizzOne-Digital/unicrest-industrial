"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileText } from "lucide-react";
import { mainNav } from "@/config/site";
import { services } from "@/data/services";
import { iconMap } from "@/lib/icons";
import { cn, quoteHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setDropdown(false), [pathname]);

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(true);
  };
  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setDropdown(false), 120);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        scrolled ? "shadow-[0_8px_30px_-12px_rgb(0_61_40/0.25)]" : "shadow-none",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className={cn("container-x flex items-center justify-between transition-all duration-300", scrolled ? "h-[72px]" : "h-[84px]")}>
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              const isServices = item.href === "/services";
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={isServices ? openMenu : undefined}
                  onMouseLeave={isServices ? closeMenu : undefined}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative px-4 py-2 text-[0.95rem] font-semibold transition-colors",
                        active ? "text-forest" : "text-ink/75 hover:text-forest",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute right-4 -bottom-0.5 left-4 h-[3px] origin-left rounded-full bg-brand-gradient transition-transform duration-300",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                    {isServices && (
                      <button
                        type="button"
                        aria-label="Show product categories"
                        aria-expanded={dropdown}
                        aria-controls="services-menu"
                        onClick={() => setDropdown((v) => !v)}
                        onKeyDown={(e) => e.key === "Escape" && setDropdown(false)}
                        className="-ml-3 grid h-8 w-8 place-items-center rounded-md text-ink/60 hover:text-forest"
                      >
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", dropdown && "rotate-180")} />
                      </button>
                    )}
                  </div>

                  {isServices && (
                    <AnimatePresence>
                      {dropdown && (
                        <motion.div
                          id="services-menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 w-[420px] -translate-x-1/2 pt-4"
                          onKeyDown={(e) => e.key === "Escape" && setDropdown(false)}
                        >
                          <ul className="rounded-2xl border border-forest/10 bg-white p-3 shadow-lift">
                            {services.map((s) => {
                              const Icon = iconMap[s.icon];
                              return (
                                <li key={s.slug}>
                                  <Link
                                    href={`/services#${s.slug}`}
                                    onClick={() => setDropdown(false)}
                                    className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-mint"
                                  >
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                                      <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span>
                                      <span className="block font-display text-sm font-bold text-ink">{s.name}</span>
                                      <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{s.heading}</span>
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>
          <span className="mx-3 h-8 w-px bg-forest/15" aria-hidden="true" />
          <Link
            href={quoteHref()}
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgb(70_140_19/0.8)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Request a Quote
          </Link>
        </nav>

        <MobileMenu pathname={pathname} />
      </div>
    </header>
  );
}
