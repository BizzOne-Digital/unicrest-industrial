import { FileText, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { quoteHref } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/AnimatedSection";

export function QuoteCTA({
  title = "Let's Find the Right Products for Your Business",
  description = "Share your requirements with us and discover suitable product solutions for your organization.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-gradient bg-animated">
      <div className="absolute -top-24 -left-20 -z-10 h-72 w-72 -rotate-12 rounded-[40%] bg-lime/25" aria-hidden="true" />
      <div className="absolute -right-16 -bottom-24 -z-10 h-80 w-80 rotate-12 rounded-[40%] bg-lime-bright/20" aria-hidden="true" />
      <svg className="absolute top-0 right-0 -z-10 h-full w-1/3 text-lime/10" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M40 0h60v100H0C25 75 35 40 40 0z" fill="currentColor" />
      </svg>
      <div className="container-x py-20 md:py-24">
        <Reveal className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="h-section text-white">{title}</h2>
            <p className="mt-5 text-lg text-white/80">{description}</p>
          </div>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button href={quoteHref()} variant="lime" icon={<FileText className="h-5 w-5" aria-hidden="true" />} arrow>
              Request a Quote
            </Button>
            <Button href={siteConfig.contact.phoneHref} variant="outline-light" icon={<Phone className="h-5 w-5" aria-hidden="true" />}>
              Call Our Team
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
