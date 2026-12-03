"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { images } from "@/config/images";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/AnimatedSection";

export function IndustrialBanner() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-forest-dark py-24 md:py-32">
      {/* Parallax only from md up and when motion is allowed */}
      <motion.div className="absolute -inset-y-[14%] inset-x-0 -z-20" style={reduce ? undefined : { y }}>
        <Image src={images.banner} alt="" fill sizes="100vw" className="object-cover object-[70%_center] lg:object-center" />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-forest-dark/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-dark/90 lg:via-forest-dark/30 lg:via-45% lg:to-transparent lg:to-65%"
        aria-hidden="true"
      />
      <div className="container-x text-center lg:text-left">
        <Reveal className="lg:max-w-[560px]">
          <h2 className="h-section mx-auto max-w-4xl text-white lg:mx-0">
            One Partner. Multiple Solutions. <span className="text-lime-bright">Endless Possibilities.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85 lg:mx-0">
            From everyday workplace essentials to specialized commercial supplies, discover products that support your
            business operations.
          </p>
          <Button href="/services" variant="lime" arrow className="mt-10">
            Find Your Business Essentials
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
