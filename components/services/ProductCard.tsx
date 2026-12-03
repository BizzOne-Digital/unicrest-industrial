import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductCard({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <div
      className={cn(
        "group flex h-full items-center gap-3 rounded-xl border px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5",
        dark
          ? "border-white/10 bg-white/5 text-white hover:border-lime/60 hover:bg-white/10"
          : "border-forest/10 bg-white text-ink shadow-card hover:border-brand/40",
      )}
    >
      <CheckCircle2 className={cn("h-5 w-5 shrink-0", dark ? "text-lime-bright" : "text-brand")} aria-hidden="true" />
      <span className="text-sm font-semibold">{name}</span>
    </div>
  );
}
