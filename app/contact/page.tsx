import type { Metadata } from "next";
import { Suspense } from "react";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact Unicrest Industrial for pricing and product information on promotional products, janitorial supplies, bed linens, maintenance supplies, office furniture and storage products.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact & Request a Quote | Unicrest Industrial", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Discuss Your Business Requirements"
        description="Whether you are looking for everyday business essentials, commercial supplies, or customized promotional products, we would be happy to hear from you."
        image={images.contactHero}
        imageAlt="Modern office workspace"
        crumb="Contact"
      />
      <section className="section-y bg-offwhite">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <Reveal direction="left">
              <p className="eyebrow">Get in Touch</p>
              <h2 className="h-section mt-4">Talk to Our Team</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Reach us directly by phone or email, or send your requirements using the quote form. Pricing is provided on
                request based on your products and quantities.
              </p>
            </Reveal>
            <div className="mt-8">
              <ContactInfo />
            </div>
            {siteConfig.contact.mapEmbedUrl && (
              <iframe
                title="Unicrest Industrial location"
                src={siteConfig.contact.mapEmbedUrl}
                className="mt-6 aspect-video w-full rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
          <Reveal direction="right">
            <div id="quote-form" className="scroll-mt-28 rounded-3xl border border-forest/10 bg-white p-6 shadow-lift sm:p-10">
              <h2 className="font-display text-2xl font-extrabold md:text-3xl">Request a Quote</h2>
              <p className="mt-2 text-muted">Fields marked with * are required.</p>
              <div className="mt-8">
                <Suspense fallback={<div className="h-[640px]" aria-hidden="true" />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
