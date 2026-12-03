import Link from "next/link";
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { quoteHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

const socials = [
  { label: "Facebook", href: siteConfig.social.facebook, Icon: Facebook },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: Linkedin },
].filter((s) => s.href);

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Request a Quote", href: quoteHref() },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-white/75">
      <div className="absolute inset-x-0 top-0 h-1 bg-lime-gradient" aria-hidden="true" />
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-3 text-sm font-semibold text-lime-bright">{siteConfig.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.shortDescription}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-lime hover:text-forest-dark">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="font-display text-base font-bold text-white">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-lime-bright">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-bold text-white">Product Categories</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition-colors hover:text-lime-bright">{s.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-bold text-white">Contact Us</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-lime-bright">
                <Phone className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-lime-bright">
                <Mail className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.url} className="flex items-center gap-3 transition-colors hover:text-lime-bright">
                <Globe className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" /> {siteConfig.displayUrl}
              </a>
            </li>
            {contact.address && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" /> {contact.address}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 text-center text-sm sm:text-left">
          &copy; {year} {siteConfig.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
