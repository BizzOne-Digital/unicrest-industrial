"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileText, Mail, Phone } from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { cn, quoteHref } from "@/lib/utils";

export function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Link
        href={quoteHref()}
        className="hidden rounded-lg bg-brand-gradient px-3.5 py-2.5 text-xs font-bold text-white sm:inline-flex"
      >
        Request a Quote
      </Link>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-drawer"
        onClick={() => setOpen((v) => !v)}
        className="relative z-[70] grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest"
      >
        <span className="relative block h-4 w-5" aria-hidden="true">
          <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", open ? "top-[7px] rotate-45" : "top-0")} />
          <span className={cn("absolute top-[7px] left-0 h-0.5 w-5 rounded bg-current transition-opacity duration-200", open && "opacity-0")} />
          <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", open ? "top-[7px] -rotate-45" : "top-[14px]")} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[55] bg-forest-dark/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-drawer"
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[60] flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white px-6 pt-24 pb-8 shadow-2xl"
            >
              <ul className="space-y-1">
                {mainNav.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  const isServices = item.href === "/services";
                  return (
                    <li key={item.href}>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex-1 rounded-xl px-4 py-3.5 font-display text-lg font-bold",
                            active ? "bg-mint text-forest" : "text-ink",
                          )}
                        >
                          {item.label}
                        </Link>
                        {isServices && (
                          <button
                            type="button"
                            aria-label="Toggle product categories"
                            aria-expanded={sub}
                            onClick={() => setSub((v) => !v)}
                            className="grid h-11 w-11 place-items-center rounded-xl text-forest"
                          >
                            <ChevronDown className={cn("h-5 w-5 transition-transform", sub && "rotate-180")} />
                          </button>
                        )}
                      </div>
                      {isServices && (
                        <AnimatePresence initial={false}>
                          {sub && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="ml-4 overflow-hidden border-l-2 border-lime/50"
                            >
                              {services.map((s) => (
                                <li key={s.slug}>
                                  <Link
                                    href={`/services#${s.slug}`}
                                    onClick={close}
                                    className="block px-4 py-2.5 text-[0.95rem] font-medium text-muted hover:text-brand"
                                  >
                                    {s.name}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      )}
                    </li>
                  );
                })}
              </ul>
              <Link
                href={quoteHref()}
                onClick={close}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-4 font-bold text-white"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                Request a Quote
              </Link>
              <div className="mt-auto space-y-3 pt-10 text-sm">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 text-ink">
                  <Phone className="h-4 w-4 text-brand" aria-hidden="true" /> {siteConfig.contact.phone}
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 break-all text-ink">
                  <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {siteConfig.contact.email}
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
