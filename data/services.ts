import { images } from "@/config/images";

export type ServiceSlug =
  | "printing-promotional"
  | "janitorial"
  | "bed-linens"
  | "maintenance"
  | "storage";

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
  products: string[];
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
      "Business cards",
      "Flyers and brochures",
      "Printed marketing materials",
      "Promotional pens",
      "Customized mugs",
      "Branded tote bags",
      "Promotional apparel",
      "Notebooks and stationery",
      "Corporate promotional merchandise",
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
      "Cleaning sprays and chemicals",
      "Disinfectants",
      "Mops and buckets",
      "Brooms and brushes",
      "Cleaning cloths",
      "Disposable gloves",
      "Waste management supplies",
      "Paper towels and tissues",
      "Commercial cleaning accessories",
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
      "Bedsheets",
      "Fitted sheets",
      "Pillowcases",
      "Pillows",
      "Blankets",
      "Duvets and covers",
      "Mattress protectors",
      "Bath towels",
      "Hospitality linen products",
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
      "Hand tools",
      "Toolboxes",
      "Maintenance accessories",
      "Measuring tools",
      "Hardware supplies",
      "Protective equipment",
      "General repair essentials",
      "Facility maintenance products",
    ],
    cta: "Request Maintenance Product Information",
  },
  {
    slug: "storage",
    name: "Storage Products",
    shortName: "Storage Products",
    icon: "boxes",
    image: images.categories.storage,
    imageAlt: "Stacked cardboard boxes and storage containers",
    cardDescription:
      "Efficient storage and organization solutions for commercial spaces, offices, and industrial environments.",
    heading: "Smarter Storage. Better Organization.",
    description:
      "Explore storage and organizational products that help businesses maintain functional, efficient, and organized working environments.",
    products: [
      "Industrial shelving",
      "Storage bins",
      "Warehouse racks",
      "Storage containers",
      "Organizational cabinets",
      "Cardboard boxes",
      "Packaging accessories",
      "Workplace organization products",
    ],
    cta: "Inquire About Storage Products",
  },
];

export const inquiryCategories = [
  ...services.map((s) => ({ value: s.slug as string, label: s.name })),
  { value: "multiple", label: "Multiple Categories" },
  { value: "general", label: "General Inquiry" },
];
