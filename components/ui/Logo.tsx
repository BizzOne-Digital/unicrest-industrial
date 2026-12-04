import Link from "next/link";
import { cn } from "@/lib/utils";

/** Logo mark: a "U" with a leaf accent. Swap for the client's official SVG when supplied. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="leaf-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#468C13" />
          <stop offset="1" stopColor="#C5EF29" />
        </linearGradient>
      </defs>
      <path
        d="M10 8h12v28c0 7 4 11 10 11 3 0 6-1 8-3l6 9c-4 4-9 6-15 6-13 0-21-8-21-22V8z"
        fill="currentColor"
      />
      <path d="M36 44C30 30 36 12 58 6c3 18-6 34-22 38z" fill="url(#leaf-g)" />
      <path d="M38 41c4-10 9-18 16-28" stroke="#ffffff" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function Logo({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      aria-label="Unicrest Industrial home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className={cn("h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-rotate-3", light ? "text-white" : "text-forest")} />
      <span className="flex flex-col items-stretch leading-none">
        <span className={cn("text-center font-display text-[1.45rem] font-extrabold tracking-tight", light ? "text-white" : "text-forest")}>
          UNICREST
        </span>
        {/* "— INDUSTRIAL —" centered under the wordmark, matching the brand logo */}
        <span className={cn("mt-1 flex items-center gap-1.5", light ? "text-lime-bright" : "text-brand")}>
          <span className="h-px flex-1 bg-current" aria-hidden="true" />
          {/* Negative margin cancels the trailing letter-spacing so the word is truly centered */}
          <span className="mr-[-0.38em] text-[0.6rem] font-bold tracking-[0.38em]">INDUSTRIAL</span>
          <span className="h-px flex-1 bg-current" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
