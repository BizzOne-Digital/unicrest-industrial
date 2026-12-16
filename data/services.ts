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

const p = (file: string) => `/images/products/${file}.webp`;

/**
 * Product groups and descriptions follow the client's Company Profile (Dec 2026).
 * Selection and scope are confirmed per quotation.
 */
export const services: Service[] = [
  {
    slug: "printing-promotional",
    name: "Printing & Promotional Products",
    shortName: "Printing & Promotional",
    icon: "printer",
    image: images.categories["printing-promotional"],
    imageAlt: "Branded stationery, notebooks and printed marketing materials",
    cardDescription:
      "Branded apparel, merchandise, business printing and signage that help businesses strengthen their brand identity.",
    heading: "Make Your Brand Visible",
    description:
      "Useful branded products, business printing and clear event graphics that carry your message into everyday life. For an accurate quote, send your logo, order quantity, preferred colours, print locations, event date, and delivery address.",
    products: [
      { name: "T-shirts & polos", image: p("promotional-apparel"), description: "Everyday branded apparel for team uniforms, launches, and event giveaways." },
      { name: "Hoodies & sweatshirts", description: "Comfortable layers for staff apparel and seasonal promotions, in pullover and zip styles." },
      { name: "Caps, jackets & activewear", description: "Coordinated headwear, outerwear and athletic options for teams and events." },
      { name: "Coffee mugs & drinkware", description: "Ceramic mugs, reusable bottles, travel mugs, and tumblers for gifts and daily use." },
      { name: "Tote bags & carry bags", description: "Cotton, canvas, and non-woven styles for conferences, retail promotions, and event kits." },
      { name: "Gifts & event essentials", description: "Pens, notebooks, lanyards, keychains, and coordinated merchandise packs." },
      { name: "Business / visiting cards", description: "Single- or double-sided cards with a choice of stock weight, finish, and specialty print." },
      { name: "Letterheads & envelopes", description: "Coordinated business stationery for quotations, correspondence, and client documents." },
      { name: "Flyers, brochures & postcards", description: "Promotional print for launches, service introductions, and campaigns." },
      { name: "Folders, forms & notepads", description: "Presentation folders, branded forms, and notepads for office use and event kits." },
      { name: "Retractable & promotional banners", description: "Roll-up displays and custom printed banners for lobbies, trade shows, and campaigns." },
      { name: "Table covers & event graphics", description: "Branded table throws, backdrops, posters, and display graphics for event spaces." },
      { name: "Yard & lawn signs", description: "Printed signs for promotions, events, and directional messages." },
      { name: "Posters & rigid signs", description: "Display messages in reception areas, windows, corridors, and event spaces." },
      { name: "Window decals & stickers", description: "Branded labels, promotional stickers, and window graphics." },
      { name: "Directional & event signs", description: "Welcome, registration, wayfinding, and event signs designed around your message." },
    ],
    cta: "Inquire About Printing & Promotional Products",
  },
  {
    slug: "janitorial",
    name: "Janitorial & Cleaning Supplies",
    shortName: "Janitorial & Cleaning",
    icon: "spray",
    image: images.categories.janitorial,
    imageAlt: "Commercial cleaning supplies including spray bottles, gloves and buckets",
    cardDescription:
      "Washroom consumables, cleaning chemicals, tools, and everyday janitorial supplies for clean, professional environments.",
    heading: "Facility Essentials, Clean, Stocked & Ready",
    description:
      "Washroom consumables, cleaning chemicals, tools, and everyday janitorial supplies. Share your current brands, product codes, pack sizes, monthly usage, and dispenser models for a tailored replenishment quotation.",
    products: [
      { name: "Cleaning chemicals", image: p("cleaning-chemicals"), description: "All-purpose, glass, washroom, and floor-cleaning options for each surface and task." },
      { name: "Mops & bucket systems", image: p("mops-buckets"), description: "Mop heads, handles, wringer buckets, and replacement components." },
      { name: "Cloths, brushes & pads", image: p("cloths-brushes"), description: "Microfibre cloths, scrub brushes, sponges, and colour-coded cleaning pads." },
      { name: "Vacuum & floor equipment", image: p("vacuum-floor"), description: "Commercial vacuum and floor-care options sourced around your flooring type." },
      { name: "Towels & dispensers", image: p("towel-dispensers"), description: "Paper-towel systems, compatible refills, tissue, and soap dispensing." },
      { name: "Waste & recycling", image: p("waste-recycling"), description: "Wastebaskets, recycling containers, liners, and waste-handling accessories." },
      { name: "Gloves & hygiene supplies", image: p("gloves-hygiene"), description: "Disposable glove options for cleaning and general tasks." },
      { name: "Washroom supply programs", image: p("washroom-programs"), description: "Tissue, towel, soap, cleaning, and waste supplies in one replenishment list." },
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
    name: "Maintenance Services",
    shortName: "Maintenance Services",
    icon: "wrench",
    image: images.categories.maintenance,
    imageAlt: "Building maintenance and repair work",
    cardDescription:
      "Building repairs and general maintenance, from fencing and paving to flooring and drywall repairs.",
    heading: "Care for Your Workspace",
    description:
      "Building repairs and maintenance services for offices and commercial properties. Each project begins with a site review and a written scope, and scheduling and trade-specific work are confirmed before acceptance.",
    products: [
      { name: "Fencing", description: "Fence installation and repair for commercial properties." },
      { name: "Asphalt & concrete", description: "Asphalt and concrete repairs for parking areas, walkways, and entrances." },
      { name: "Flooring repairs", description: "Flooring repair and replacement coordination." },
      { name: "Drywall repairs", description: "Wall repairs, patching, and finishing." },
      { name: "Painting & workspace refreshes", description: "Interior painting and touch-ups to refresh your workspace." },
      { name: "Door, cabinet & hardware repairs", description: "Repairs and adjustments to doors, cabinets, and hardware." },
      { name: "Furniture assembly", description: "Assembly and adjustment of office furniture." },
      { name: "General maintenance", description: "Routine maintenance coordination for your facility." },
    ],
    cta: "Request Maintenance Services",
  },
  {
    slug: "storage",
    name: "Office Supplies, Furniture & Storage",
    shortName: "Office & Furniture",
    icon: "boxes",
    image: images.categories.storage,
    imageAlt: "Office furniture, shelving and storage containers",
    cardDescription:
      "Office supplies, electronics, furniture and storage solutions for workstations, meeting rooms, and shared spaces.",
    heading: "Comfort. Storage. Function.",
    description:
      "From stationery cupboards to connected workstations, bring your office purchasing into one request. Provide a floor plan or measurements, quantities, preferred finish, and delivery requirements so the quotation can address the complete setup.",
    products: [
      { name: "Office chairs", image: p("office-chairs"), description: "Mesh task seating and executive or guest chair options." },
      { name: "Desks & workstations", image: p("desks-workstations"), description: "Office desks and coordinated work surfaces for every team." },
      { name: "Cabinets & storage", image: p("cabinets-storage"), description: "Storage cabinets, filing options, bookcases, and pedestals." },
      { name: "Tables & shared spaces", image: p("tables-meeting"), description: "Meeting, training, reception, and breakroom tables." },
      { name: "Stationery & desk supplies", image: p("stationery-desk"), description: "Pens, staplers, clips, notebooks, desk organizers, and office essentials." },
      { name: "Electronics & accessories", image: p("electronics"), description: "Monitors, keyboards, headsets, webcams, docking stations, and cables." },
      { name: "Paper, filing & mailing", description: "Copy paper, envelopes, labels, folders, binders, and document storage." },
      { name: "Print & presentation", description: "Printers, scanners, ink and toner, shredders, laminators, and whiteboards." },
      { name: "Shelving & storage bins", description: "Industrial shelving, storage bins, and containers for supplies and stock." },
    ],
    cta: "Inquire About Office Supplies & Furniture",
  },
];

export const inquiryCategories = [
  ...services.map((s) => ({ value: s.slug as string, label: s.name })),
  { value: "multiple", label: "Multiple Categories" },
  { value: "general", label: "General Inquiry" },
];
