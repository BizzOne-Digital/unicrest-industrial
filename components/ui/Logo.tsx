import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logoDark from "@/public/logo/unicrest-logo-horizontal.png";
import logoLight from "@/public/logo/unicrest-logo-horizontal-light.png";

/** Official Unicrest Industrial logo (taken from the client's company profile). */
export function Logo({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Unicrest Industrial home" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={variant === "light" ? logoLight : logoDark}
        alt="Unicrest Industrial"
        priority={variant === "dark"}
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}
