import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "lime" | "outline" | "outline-light" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-[0_10px_24px_-10px_rgb(70_140_19/0.8)] hover:shadow-[0_14px_30px_-10px_rgb(70_140_19/0.9)]",
  lime: "bg-lime-gradient text-forest-dark shadow-[0_10px_28px_-10px_rgb(197_239_41/0.7)]",
  outline: "border-2 border-forest/15 text-forest hover:border-brand hover:bg-mint",
  "outline-light": "border-2 border-white/30 text-white hover:border-lime-bright hover:bg-white/10",
  ghost: "text-forest hover:text-brand",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

export function Button({ href, variant = "primary", icon, arrow, children, className, ...rest }: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-[0.95rem] font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
    styles[variant],
    className,
  );
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  const external = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  return external ? (
    <a href={href} className={cls} {...rest}>{content}</a>
  ) : (
    <Link href={href} className={cls} {...rest}>{content}</Link>
  );
}
