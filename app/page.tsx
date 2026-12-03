import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryNavigation } from "@/components/home/CategoryNavigation";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductCategories } from "@/components/home/ProductCategories";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { IndustrialBanner } from "@/components/home/IndustrialBanner";
import { FAQSection } from "@/components/home/FAQSection";
import { QuoteCTA } from "@/components/home/QuoteCTA";

export const metadata: Metadata = {
  title: { absolute: "Unicrest Industrial | Wholesale & Business Supply Solutions" },
  alternates: { canonical: "/" },
  openGraph: { title: "Unicrest Industrial | Wholesale & Business Supply Solutions", url: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryNavigation />
      <AboutSection />
      <ProductCategories />
      <IndustriesSection />
      <WhyChooseUs />
      <HowItWorks />
      <IndustrialBanner />
      <FAQSection />
      <QuoteCTA />
    </>
  );
}
