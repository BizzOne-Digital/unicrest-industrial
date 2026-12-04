import type { Metadata } from "next";
import { images } from "@/config/images";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceNavigation } from "@/components/services/ServiceNavigation";
import { ServiceSection } from "@/components/services/ServiceSection";
import { QuoteCTA } from "@/components/home/QuoteCTA";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Printing and promotional products, janitorial supplies, bed linens, maintenance supplies, office furniture and storage products for businesses. Contact Unicrest Industrial for pricing.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Products & Services | Unicrest Industrial", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products & Services"
        title="Comprehensive Supply Solutions for Your Business"
        description="Explore our diverse range of industrial and commercial product categories designed to support your organization's daily operations."
        image={images.servicesHero}
        imageAlt="Warehouse aisle stocked with boxed supplies"
        crumb="Services"
      />
      <ServiceNavigation />
      {services.map((s, i) => (
        <ServiceSection key={s.slug} service={s} index={i} />
      ))}
      <QuoteCTA
        title="Need Products From More Than One Category?"
        description="Tell us everything you need in a single inquiry and our team will respond with pricing and product information."
      />
    </>
  );
}
