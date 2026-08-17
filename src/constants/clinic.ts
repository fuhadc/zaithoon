export const CLINIC = {
  name: "Zaytoon Dental & Orthodontic Center",
  shortName: "Zaytoon",
  tagline: {
    en: "Luxury dentistry. Confident smiles.",
    ar: "طب أسنان فاخر. ابتسامات واثقة.",
  },
  brand: {
    logoMark: "/images/brand/logo-mark.png",
    logoMarkDark: "/images/brand/logo-mark-dark.png",
    logoFull: "/images/brand/logo-full.png",
    logoFullDark: "/images/brand/logo-full-dark.png",
  },
  phone: "+971500000000",
  phoneDisplay: "+971 50 000 0000",
  whatsapp: "971500000000",
  email: "hello@zaytoondental.com",
  address: {
    en: "Zaytoon Dental & Orthodontic Center, Premium Medical District",
    ar: "مركز زيتون لطب الأسنان والتقويم، الحي الطبي الفاخر",
  },
  city: {
    en: "Dubai, UAE",
    ar: "دبي، الإمارات",
  },
  hours: {
    en: "Sat–Thu 9:00 AM – 9:00 PM · Fri 2:00 PM – 9:00 PM",
    ar: "السبت–الخميس ٩ ص – ٩ م · الجمعة ٢ م – ٩ م",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.5!2d55.27!3d25.20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDEyJzAwLjAiTiA1NcKwMTYnMTIuMCJF!5e0!3m2!1sen!2sae!4v1700000000000",
  social: {
    instagram: "https://instagram.com/zaytoondental",
    facebook: "https://facebook.com/zaytoondental",
    youtube: "https://youtube.com/@zaytoondental",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zaytoondental.com",
} as const;

export const NAV_LINKS = [
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/doctors", key: "doctors" },
  { href: "/gallery", key: "gallery" },
  { href: "/blog", key: "blog" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;
