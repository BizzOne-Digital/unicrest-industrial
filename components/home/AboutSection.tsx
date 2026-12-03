import Image from "next/image";
import { Boxes, Briefcase, ShieldCheck } from "lucide-react";
import { images } from "@/config/images";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

const highlights = [
  { label: "Diverse Product Range", Icon: Boxes },
  { label: "Business-Focused Solutions", Icon: Briefcase },
  { label: "Commitment to Quality", Icon: ShieldCheck },
];

export function AboutSection() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="bg-dots absolute top-16 right-0 h-64 w-64 opacity-60" aria-hidden="true" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="left" className="relative">
          <div className="absolute -top-5 -left-5 h-32 w-32 rounded-2xl bg-lime-gradient" aria-hidden="true" />
          <div className="absolute -right-5 -bottom-5 h-40 w-40 rounded-2xl border-2 border-brand/40" aria-hidden="true" />
          <div className="relative aspect-[7/5] overflow-hidden rounded-2xl shadow-lift ring-4 ring-white">
            <Image
              src={images.about}
              alt="Illustrative rendering of a modern distribution facility"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal direction="right">
          <p className="eyebrow">About Our Company</p>
          <h2 className="h-section mt-4">Your Reliable Partner for Everyday Business Essentials</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            <p>
              Unicrest Industrial is a business-focused wholesale and distribution company dedicated to providing practical,
              quality products that support everyday commercial operations.
            </p>
            <p>
              Our diverse range of business essentials includes printing and promotional products, janitorial supplies, bed
              linens, maintenance products, and storage solutions. We aim to simplify the sourcing process by bringing multiple
              business supply categories together in one place.
            </p>
            <p>
              We understand that every organization has unique requirements, which is why we focus on providing product
              solutions that align with your operational needs.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {highlights.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-forest/10 bg-offwhite p-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-mint text-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm leading-tight font-semibold text-ink">{label}</span>
              </li>
            ))}
          </ul>
          <Button href="/services" className="mt-9" arrow>
            Discover Our Services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
