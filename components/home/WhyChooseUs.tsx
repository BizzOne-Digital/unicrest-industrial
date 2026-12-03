import { benefits } from "@/data/industries";
import { iconMap } from "@/lib/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";

export function WhyChooseUs() {
  return (
    <section className="section-y relative overflow-hidden bg-mint">
      <svg className="absolute -top-10 -right-20 h-80 w-80 text-lime/20" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M20 90C10 50 30 10 95 5c5 50-25 80-75 85z" fill="currentColor" />
      </svg>
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Why Unicrest"
          title="Why Choose Unicrest Industrial?"
          description="A practical, business-first approach to sourcing the supplies your organization relies on every day."
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => {
            const Icon = iconMap[b.icon];
            return (
              <StaggerItem key={b.title} className="h-full">
                <div className="group h-full rounded-2xl bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-mint text-brand ring-8 ring-mint/50 transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold">{b.title}</h3>
                  <span className="mt-3 block h-0.5 w-10 rounded-full bg-lime transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                  <p className="mt-4 leading-relaxed text-muted">{b.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
