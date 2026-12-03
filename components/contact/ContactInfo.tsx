import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Stagger, StaggerItem } from "@/components/ui/AnimatedSection";

export function ContactInfo() {
  const { contact } = siteConfig;
  const cards = [
    { label: "Call Us", value: contact.phone, href: contact.phoneHref, Icon: Phone },
    { label: "Email Us", value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: "Website", value: siteConfig.displayUrl, href: siteConfig.url, Icon: Globe },
    ...(contact.address ? [{ label: "Address", value: contact.address, href: "", Icon: MapPin }] : []),
  ];

  return (
    <Stagger className="grid gap-4">
      {cards.map(({ label, value, href, Icon }) => {
        const inner = (
          <>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mint text-brand transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold tracking-widest text-muted uppercase">{label}</span>
              <span className="mt-1 block font-display font-bold break-words text-ink">{value}</span>
            </span>
          </>
        );
        const cls =
          "group flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40";
        return (
          <StaggerItem key={label}>
            {href ? <a href={href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
