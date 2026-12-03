"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ExternalLink, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { inquiryCategories } from "@/data/services";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  quantity: string;
  message: string;
};

const empty: Fields = { name: "", company: "", email: "", phone: "", category: "", quantity: "", message: "" };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!f.company.trim()) e.company = "Please enter your company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
  if (!f.category) e.category = "Please select a product category.";
  if (f.message.trim().length < 10) e.message = "Please describe your requirements (at least 10 characters).";
  return e;
}

/**
 * Inquiry form. No backend is configured yet, so on submit it opens the
 * visitor's email app with a prefilled message. Swap `submit` for a real
 * service (e.g. a Route Handler + email provider) once approved.
 */
export function ContactForm() {
  const params = useSearchParams();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const cat = params.get("category");
    if (cat && inquiryCategories.some((c) => c.value === cat)) {
      setFields((f) => ({ ...f, category: cat }));
    }
  }, [params]);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (opening) return;
    const errs = validate(fields);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setOpening(true);
    const categoryLabel = inquiryCategories.find((c) => c.value === fields.category)?.label ?? fields.category;
    const subject = `Quote Request: ${categoryLabel} - ${fields.company}`;
    const body = [
      `Full Name: ${fields.name}`,
      `Company: ${fields.company}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Product Category: ${categoryLabel}`,
      `Estimated Quantity: ${fields.quantity || "Not specified"}`,
      "",
      "Message:",
      fields.message,
    ].join("\n");
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
    // Short lock to prevent accidental double-clicks opening multiple drafts.
    setTimeout(() => setOpening(false), 2500);
  };

  const input =
    "mt-2 block w-full rounded-xl border bg-white px-4 py-3.5 text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:ring-4 focus:ring-lime/25 focus:outline-none";

  const Field = ({ id, label, optional, children }: { id: keyof Fields; label: string; optional?: boolean; children: React.ReactNode }) => (
    <div>
      <label htmlFor={`f-${id}`} className="text-sm font-semibold text-ink">
        {label} {optional ? <span className="font-normal text-muted">(optional)</span> : <span className="text-brand" aria-hidden="true">*</span>}
      </label>
      {children}
      {errors[id] && (
        <p id={`e-${id}`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700" role="alert">
          <AlertCircle className="h-4 w-4" aria-hidden="true" /> {errors[id]}
        </p>
      )}
    </div>
  );

  const aria = (id: keyof Fields) => ({
    id: `f-${id}`,
    name: id,
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
    className: cn(input, errors[id] ? "border-red-400" : "border-forest/15"),
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="form-note">
      {Field({ id: "name", label: "Full Name", children: <input type="text" autoComplete="name" value={fields.name} onChange={set("name")} required {...aria("name")} /> })}
      {Field({ id: "company", label: "Company Name", children: <input type="text" autoComplete="organization" value={fields.company} onChange={set("company")} required {...aria("company")} /> })}
      {Field({ id: "email", label: "Email Address", children: <input type="email" autoComplete="email" value={fields.email} onChange={set("email")} required {...aria("email")} /> })}
      {Field({ id: "phone", label: "Phone Number", children: <input type="tel" autoComplete="tel" value={fields.phone} onChange={set("phone")} required {...aria("phone")} /> })}
      {Field({
        id: "category",
        label: "Product Category",
        children: (
          <select value={fields.category} onChange={set("category")} required {...aria("category")}>
            <option value="">Select a category</option>
            {inquiryCategories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        ),
      })}
      {Field({ id: "quantity", label: "Estimated Quantity", optional: true, children: <input type="text" placeholder="e.g. 500 units" value={fields.quantity} onChange={set("quantity")} {...aria("quantity")} /> })}
      <div className="sm:col-span-2">
        {Field({ id: "message", label: "Message", children: <textarea rows={5} placeholder="Tell us about the products you need, sizes, branding, delivery timelines, etc." value={fields.message} onChange={set("message")} required {...aria("message")} /> })}
      </div>

      <div className="sm:col-span-2">
        <p id="form-note" className="flex items-start gap-2 rounded-xl bg-mint p-4 text-sm text-forest">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Submitting opens your email application with your inquiry prefilled, addressed to {siteConfig.contact.email}. Please press send in your email app to complete your request.
        </p>
        <button
          type="submit"
          disabled={opening}
          className="mt-5 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-8 py-4 font-bold text-white shadow-[0_10px_24px_-10px_rgb(70_140_19/0.8)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {opening ? "Opening your email app..." : "Request a Quote"}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(opens your email application)</span>
        </button>
        <div aria-live="polite">
          {opened && (
            <p className="mt-4 text-sm text-muted">
              Your email app should now be open with a draft. If nothing opened, email us directly at{" "}
              <a className="font-semibold text-brand underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{" "}
              or call <a className="font-semibold text-brand underline" href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
