export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Link to the contact form, optionally preselecting a product category. */
export const quoteHref = (category?: string) =>
  category ? `/contact?category=${category}#quote-form` : "/contact#quote-form";
