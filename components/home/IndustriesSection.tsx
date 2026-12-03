import { industries } from "@/data/industries";
import { iconMap } from "@/lib/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";

export function IndustriesSection() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="bg-grid-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Industries"
          title="Supporting Businesses Across Multiple Industries"
          description="Our product categories are suited to a wide range of organizations that rely on dependable everyday supplies."
        />
        <Stagger className="mt-14 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = iconMap[ind.icon];
            return (
              <StaggerItem key={ind.name} className="h-full">
                <div className="group relative flex h-full flex-col items-start overflow-hidden rounded-2xl border border-forest/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 md:p-7">
                  <span className="absolute top-4 right-5 font-display text-3xl font-extrabold text-forest/5 transition-colors group-hover:text-lime/25" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest text-lime-bright transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[0.95rem] leading-snug font-bold md:text-base">{ind.name}</h3>
                  <span className="mt-4 h-0.5 w-8 rounded-full bg-lime transition-all duration-300 group-hover:w-14" aria-hidden="true" />
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
