import { cn } from "@/lib/utils";
import { Reveal } from "./AnimatedSection";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", light && "text-lime-bright")}>{eyebrow}</p>}
      <h2 className={cn("h-section mt-4", light && "text-white")}>{title}</h2>
      <div className={cn("mt-5 h-1 w-16 rounded-full bg-brand-gradient", align === "center" && "mx-auto")} aria-hidden="true" />
      {description && (
        <p className={cn("mt-5 text-lg leading-relaxed", light ? "text-white/75" : "text-muted")}>{description}</p>
      )}
    </Reveal>
  );
}
