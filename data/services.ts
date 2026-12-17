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
  /** Short line under the name, e.g. "T200 · Everyday percale". */
  subtitle?: string;
  image?: string;
  description?: string;
  /** Spec rows shown under the description, e.g. Thread count / 200. */
  specs?: { label: string; value: string }[];
};

/** Optional reference table shown at the end of a category section. */
export type InfoTable = {
  title: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  note?: string;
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
  /** Small print shown under the product grid. */
  note?: string;
  tables?: InfoTable[];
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
      { name: "Tork bathroom tissue rolls", description: "Tork washroom tissue and paper roll refills for commercial washrooms." },
      { name: "Tork towels & dispensers", image: p("towel-dispensers"), description: "Tork paper-towel, tissue, and soap dispensers with compatible refills for washrooms, kitchens, and shared workspaces." },
      { name: "Cleaning chemicals", image: p("cleaning-chemicals"), description: "All-purpose, glass, washroom, and floor-cleaning options for each surface and task." },
      { name: "Mops & bucket systems", image: p("mops-buckets"), description: "Mop heads, handles, wringer buckets, and replacement components." },
      { name: "Cloths, brushes & pads", image: p("cloths-brushes"), description: "Microfibre cloths, scrub brushes, sponges, and colour-coded cleaning pads." },
      { name: "Vacuum & floor equipment", image: p("vacuum-floor"), description: "Commercial vacuum and floor-care options sourced around your flooring type." },
      { name: "Waste & recycling", image: p("waste-recycling"), description: "Wastebaskets, recycling containers, liners, and waste-handling accessories." },
      { name: "Gloves & hygiene supplies", image: p("gloves-hygiene"), description: "Disposable glove options for cleaning and general tasks." },
      { name: "Washroom supply programs", image: p("washroom-programs"), description: "Tissue, towel, soap, cleaning, and waste supplies in one replenishment list." },
    ],
    note: "Tork and other brands can be arranged on inquiry. Photos are illustrative.",
    cta: "Request Janitorial Product Information",
  },
  {
    slug: "bed-linens",
    name: "Bedding & Linen",
    shortName: "Bedding & Linen",
    icon: "bed",
    image: images.categories["bed-linens"],
    imageAlt: "Hotel bed made with white sheets and pillows, with folded white towels",
    cardDescription:
      "White commercial sheets, pillowcases and towels for hotels, retirement residences and long-term care homes.",
    heading: "Hospitality & Senior Living",
    description:
      "White commercial sheets, pillowcases and towels for hotels, retirement residences and long-term care homes. All three sheet grades use a 60% cotton / 40% polyester blend. Select a thread count, finished size and hem colour to match your linen programme.",
    products: [
      {
        name: "T200 queen flat sheet",
        subtitle: "T200 · Everyday percale",
        image: p("linen-t200-sheet"),
        description: "A crisp, single-pick percale sheet for regular room turnovers. Brown hem thread helps staff sort this queen size.",
        specs: [
          { label: "Thread count", value: "200" },
          { label: "Finished size", value: "90″ × 110″" },
          { label: "Colour / hem", value: "White / brown stitch" },
          { label: "Case pack", value: "12 sheets" },
        ],
      },
      {
        name: "T250 queen flat sheet",
        subtitle: "T250 · Tone-on-tone stripe",
        image: p("linen-t250-sheet"),
        description: "A mercerized cotton-poly sheet with a subtle white-on-white stripe and extra length for tucking.",
        specs: [
          { label: "Thread count", value: "250" },
          { label: "Finished size", value: "94″ × 120″" },
          { label: "Colour / hem", value: "White stripe / confirm" },
          { label: "Case pack", value: "12 sheets" },
        ],
      },
      {
        name: "T350 premium flat sheet",
        subtitle: "T350 · Ring-spun stripe",
        image: p("linen-t350-sheet"),
        description: "Ring-spun cotton in a cotton-poly blend, woven single-pick with an 8 mm white-on-white stripe. Size-coded hem threads help identify sheets during sorting.",
        specs: [
          { label: "Thread count", value: "350" },
          { label: "Finished size", value: "Confirm with quote" },
          { label: "Colour / hem", value: "White stripe / size-coded" },
          { label: "Case pack", value: "Confirm with quote" },
        ],
      },
      {
        name: "White cotton terry towels",
        subtitle: "100% cotton · 500 GSM",
        image: p("linen-terry-towels"),
        description: "Bath towels, hand towels and washcloths in 100% cotton, 500 GSM. GSM is fabric weight in grams per square metre.",
        specs: [
          { label: "Bath towel", value: "26″ × 52″ · 12 towels" },
          { label: "Hand towel", value: "Confirm size · 12 towels" },
          { label: "Washcloth", value: "Confirm size · 12 towels" },
        ],
      },
    ],
    tables: [
      {
        title: "Size & sorting guide",
        intro: "Use the finished dimensions of the sheet you currently buy. For fitted sheets, include the mattress and topper depth. Ask about matching pillowcases.",
        columns: ["Bed size", "Example flat sheet sizes", "Fitted mattress dimensions"],
        rows: [
          ["Twin / Twin XL", "66″ × 104″ or 66″ × 108″", "39″ × 75″ or 39″ × 80″"],
          ["Double / Full", "81″ × 104″ or 81″ × 115″", "54″ × 75″ or 54″ × 80″"],
          ["Queen", "90″ × 110″ or 90″ × 115″", "60″ × 80″"],
          ["King", "108″ × 110″ or 108″ × 115″", "Confirm mattress width × length"],
        ],
        note: "Sizes are examples and vary by collection. Confirm finished dimensions, pocket depth, hem colour and pack size on your quote.",
      },
    ],
    note: "Pricing, availability and delivery are confirmed by quote. Photos are illustrative. Include the sizes and hem colours your housekeeping team uses, and ask for a quote or a sample.",
    cta: "Request a Linen Quote or Sample",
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
