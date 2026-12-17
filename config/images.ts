/**
 * All website images live in /public/images. To replace one, overwrite the
 * file with the same name and size (see README for the size list).
 */
const img = (file: string) => `/images/${file}`;

export const images = {
  hero: img("01-home-hero-desktop.webp"), // 2400 x 1200
  heroMobile: img("02-home-hero-mobile.webp"), // 1080 x 1600
  about: img("03-about-warehouse.webp"), // 1400 x 1000
  servicesHero: img("09-services-hero.webp"), // 2400 x 900
  banner: img("10-industrial-cta.webp"), // 1920 x 800
  contactHero: img("11-contact-hero.webp"), // 1920 x 800
  categories: {
    "printing-promotional": img("04-printing-promotional.webp"), // 1200 x 900
    janitorial: img("05-janitorial-products.webp"),
    "bed-linens": img("06-bed-linens-hospitality.webp"), // 1440 x 960, from client
    maintenance: img("07-maintenance-supplies.webp"),
    storage: img("08-storage-products.webp"),
  },
};
