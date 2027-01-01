export const CLINIC = {
  name: "Zaytoon Dental Clinic And Orthodontic Center",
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
  phone: "+96892800161",
  phoneDisplay: "+968 9280 0161",
  whatsapp: "96892800161",
  email: "zaytoondental@gmail.com",
  address: {
    en: "Al Amerat - Al Ghubra Road, Muscat, Al Amarat 119, Oman",
    ar: "مركز زيتون لطب الأسنان والتقويم، طريق العامرات - الغبرة، مسقط، العامرات 119، عمان",
  },
  city: {
    en: "Al Amerat, Muscat, Oman",
    ar: "العامرات، مسقط، عمان",
  },
  hours: {
    en: "Sat–Thu 9:00 AM – 1:00 PM, 4:30 PM – 9:00 PM · Friday Closed",
    ar: "السبت–الخميس ٩:٠٠ ص – ١:٠٠ م، ٤:٣٠ م – ٩:٠٠ م · الجمعة مغلق",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.610680968461!2d58.4876339!3d23.510528400000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e91fbac59ab17db%3A0x85d9236a9276627f!2sZaytoon%20Dental%20Clinic%20And%20Orthodontic%20Center%20L%20L%20C!5e0!3m2!1sen!2som!4v1787726868076!5m2!1sen!2som",
  mapDirectionsUrl: "https://maps.app.goo.gl/bDH8mo55CoaTQuoe8",
  social: {
    instagram: "https://instagram.com/zaytoon.dental",
    facebook: "https://facebook.com/zaytoon.dentalcare",
    youtube: "https://youtube.com/@zaytoondental",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zaytoondental.com",
} as const;

export const NAV_LINKS = [
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/technology", key: "technology" },
  { href: "/doctors", key: "doctors" },
  { href: "/gallery", key: "gallery" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;
