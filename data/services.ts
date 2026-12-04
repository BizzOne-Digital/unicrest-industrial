import { images } from "@/config/images";

export type ServiceSlug =
  | "printing-promotional"
  | "janitorial"
  | "bed-linens"
  | "maintenance"
  | "storage";

/**
 * One product inside a category. Add `image` (path under /public) once the
 * client supplies a photo; without it the card shows a branded icon tile.
 */
export type Product = {
  name: string;
  image?: string;
  description?: string;
};

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  icon: string;
  image: string;
  imageAlt: string;
  cardDescription: string;
  heading: string;
  description: string;
  products: Product[];
  cta: string;
};

/** Product examples are proposed content. Confirm with the client before claiming inventory. */
export const services: Service[] = [
  {
    slug: "printing-promotional",
    name: "Printing & Promotional Products",
    shortName: "Printing & Promotional",
    icon: "printer",
    image: images.categories["printing-promotional"],
    imageAlt: "Branded stationery, notebooks and printed marketing materials",
    cardDescription:
      "Professional printing and customized promotional products that help businesses strengthen their brand identity.",
    heading: "Make Your Brand Stand Out",
    description:
      "Explore printing and promotional product solutions that help businesses communicate their identity and strengthen brand visibility.",
    products: [
      { name: "Business cards" },
      { name: "Flyers and brochures" },
      { name: "Printed marketing materials" },
      { name: "Promotional pens" },
      { name: "Customized mugs" },
      { name: "Branded tote bags" },
      { name: "Promotional apparel" },
      { name: "Notebooks and stationery" },
      { name: "Corporate promotional merchandise" },
    ],
    cta: "Inquire About Printing & Promotional Products",
  },
  {
    slug: "janitorial",
    name: "Janitorial Products",
    shortName: "Janitorial Products",
    icon: "spray",
    image: images.categories.janitorial,
    imageAlt: "Commercial cleaning supplies including spray bottles, gloves and buckets",
    cardDescription:
      "Essential cleaning and hygiene products to help maintain clean, organized, and professional environments.",
    heading: "Cleaning Essentials for Professional Environments",
    description:
      "Discover practical cleaning and hygiene products for maintaining commercial, office, institutional, and industrial environments.",
    products: [
      { name: "Cleaning sprays and chemicals" },
      { name: "Disinfectants" },
      { name: "Mops and buckets" },
      { name: "Brooms and brushes" },
      { name: "Cleaning cloths" },
      { name: "Disposable gloves" },
      { name: "Waste management supplies" },
      { name: "Paper towels and tissues" },
      { name: "Commercial cleaning accessories" },
    ],
    cta: "Request Janitorial Product Information",
  },
  {
    slug: "bed-linens",
    name: "Bed Linens",
    shortName: "Bed Linens",
    icon: "bed",
    image: images.categories["bed-linens"],
    imageAlt: "Crisp white hotel bed linens and pillows",
    cardDescription:
      "Comfortable and practical linen solutions for hospitality, commercial, and institutional requirements.",
    heading: "Comfort and Quality for Commercial Requirements",
    description:
      "Explore practical linen solutions suitable for hospitality businesses, institutions, accommodation facilities, and commercial environments.",
    products: [
      { name: "Bedsheets" },
      { name: "Fitted sheets" },
      { name: "Pillowcases" },
      { name: "Pillows" },
      { name: "Blankets" },
      { name: "Duvets and covers" },
      { name: "Mattress protectors" },
      { name: "Bath towels" },
      { name: "Hospitality linen products" },
    ],
    cta: "Inquire About Bed Linens",
  },
  {
    slug: "maintenance",
    name: "Maintenance Supplies",
    shortName: "Maintenance Supplies",
    icon: "wrench",
    image: images.categories.maintenance,
    imageAlt: "Hand tools and maintenance equipment arranged on a workbench",
    cardDescription:
      "Practical maintenance essentials designed to support facility upkeep and everyday operational needs.",
    heading: "Essentials for Everyday Facility Maintenance",
    description:
      "Discover maintenance supplies designed to support workplace upkeep, facility organization, and everyday operational requirements.",
    products: [
      { name: "Hand tools" },
      { name: "Toolboxes" },
      { name: "Maintenance accessories" },
      { name: "Measuring tools" },
      { name: "Hardware supplies" },
      { name: "Protective equipment" },
      { name: "General repair essentials" },
      { name: "Facility maintenance products" },
    ],
    cta: "Request Maintenance Product Information",
  },
  {
    slug: "storage",
    name: "Office Furniture & Storage Products",
    shortName: "Office Furniture & Storage",
    icon: "boxes",
    image: images.categories.storage,
    imageAlt: "Office furniture, shelving and storage containers",
    cardDescription:
      "Office furniture and efficient storage solutions for commercial spaces, offices, and industrial environments.",
    heading: "Functional Workspaces. Smarter Storage.",
    description:
      "Explore office furniture, storage and organizational products that help businesses maintain functional, efficient, and organized working environments.",
    products: [
      { name: "Office desks and workstations" },
      { name: "Office chairs" },
      { name: "Filing cabinets" },
      { name: "Bookcases and office shelving" },
      { name: "Lockers" },
      { name: "Industrial shelving" },
      { name: "Storage bins" },
      { name: "Warehouse racks" },
      { name: "Storage containers" },
      { name: "Organizational cabinets" },
      { name: "Cardboard boxes" },
      { name: "Packaging accessories" },
      { name: "Workplace organization products" },
    ],
    cta: "Inquire About Office Furniture & Storage",
  },
];

export const inquiryCategories = [
  ...services.map((s) => ({ value: s.slug as string, label: s.name })),
  { value: "multiple", label: "Multiple Categories" },
  { value: "general", label: "General Inquiry" },
];
