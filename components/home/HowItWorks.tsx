import { steps } from "@/data/industries";
import { iconMap } from "@/lib/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";

export function HowItWorks() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="How It Works"
          title="Business Supplies Made Simple"
          description="A straightforward inquiry process. Our team works with you directly on pricing and requirements."
        />
        <div className="relative mt-16">
          <div className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 overflow-hidden rounded-full bg-forest/10 lg:block" aria-hidden="true">
            <div className="bg-lime-gradient bg-animated h-full w-full" />
          </div>
          <Stagger className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = iconMap[s.icon];
              return (
                <StaggerItem key={s.title} className="h-full">
                  <div className="group flex h-full flex-col items-center text-center">
                    <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-forest-gradient bg-forest text-lime-bright shadow-lift transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                      <span className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full bg-lime-bright font-display text-xs font-extrabold text-forest-dark">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <div className="mt-6 flex-1 rounded-2xl border border-forest/10 bg-offwhite p-6">
                      <p className="text-xs font-bold tracking-widest text-brand uppercase">Step {String(i + 1).padStart(2, "0")}</p>
                      <h3 className="mt-2 font-display text-lg font-bold">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
