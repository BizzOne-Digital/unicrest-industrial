"use client";

import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { images } from "@/config/images";
import { quoteHref } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;
const alt = "Unicrest Industrial business supplies including promotional products, cleaning supplies, linens, tools and storage in a warehouse";

// Art direction: the browser downloads only the image that matches the viewport.
const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({ alt, src: images.hero, width: 2400, height: 1200, sizes: "100vw", quality: 80 });
const {
  props: { srcSet: mobileSrcSet, ...imgProps },
} = getImageProps({ alt, src: images.heroMobile, width: 1080, height: 1600, sizes: "100vw", quality: 80, priority: true });

export function Hero() {
  const reduce = useReducedMotion();
  const anim = (props: object) => (reduce ? {} : props);

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-forest-dark lg:min-h-[clamp(620px,50vw,820px)] lg:justify-center">
      {/* Image: stacked below the text on mobile, full background on desktop */}
      <motion.div
        className="relative order-2 h-[440px] sm:h-[560px] lg:absolute lg:inset-0 lg:-z-20 lg:order-none lg:h-auto"
        {...anim({ initial: { scale: 1.08, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 1.4, ease } })}
      >
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
          <source media="(max-width: 1023px)" srcSet={mobileSrcSet} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is set via imgProps */}
          <img {...imgProps} className="h-full w-full object-cover object-[center_60%] lg:object-center" />
        </picture>
        {/* Mobile: blend image top into the green text area */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-forest-dark to-transparent lg:hidden" aria-hidden="true" />
        {/* Desktop: deepen the image's built-in green curve for text contrast */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-forest-dark/85 via-forest-dark/25 via-40% to-transparent to-60% lg:block" aria-hidden="true" />
      </motion.div>

      <div className="absolute top-24 -left-24 -z-10 h-72 w-72 animate-float rounded-full bg-lime/15 blur-3xl" aria-hidden="true" />

      <div className="container-x relative order-1 pt-16 pb-6 sm:pt-20 lg:order-none lg:py-24">
        <div className="max-w-xl lg:max-w-[500px] xl:max-w-[540px]">
          <motion.p
            className="eyebrow text-lime-bright"
            {...anim({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease } })}
          >
            Your Trusted Business Supply Partner
          </motion.p>
          <motion.h1
            className="h-display mt-5 text-white drop-shadow-[0_2px_12px_rgb(0_53_34/0.5)]"
            {...anim({ initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay: 0.1, ease } })}
          >
            {/* Fixed, evenly balanced lines on every screen size */}
            <span className="block">Industrial</span>
            <span className="block">Essentials for</span>
            <span className="block text-lime-bright">Your Business</span>
          </motion.h1>
          <motion.p
            className="mt-6 text-lg leading-relaxed text-white/85 drop-shadow-[0_1px_8px_rgb(0_53_34/0.6)]"
            {...anim({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.3, ease } })}
          >
            Unicrest Industrial brings together essential business supplies, from printing and promotional products to
            janitorial solutions, quality bed linens, maintenance supplies, office furniture and storage products, helping your business stay
            organized and operate efficiently.
          </motion.p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <motion.div {...anim({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.45, ease } })}>
              <Button href={quoteHref()} variant="lime" icon={<FileText className="h-5 w-5" aria-hidden="true" />} arrow className="w-full sm:w-auto">
                Request a Quote
              </Button>
            </motion.div>
            <motion.div {...anim({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.58, ease } })}>
              <Button href="#products" variant="outline-light" className="w-full bg-forest-dark/40 sm:w-auto">
                Explore Our Products
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <a
        href="#categories"
        aria-label="Scroll to product categories"
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="flex h-11 w-7 justify-center rounded-full border-2 border-white/60 bg-forest-dark/30 pt-2">
          <span className="h-2 w-1 animate-scroll-cue rounded-full bg-lime-bright" />
        </span>
      </a>
    </section>
  );
}
