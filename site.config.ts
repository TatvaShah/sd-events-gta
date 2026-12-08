import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "SD Events",
  tagline: "Event decor and styling for dholki, mehndi and wedding setups, with custom Urdu welcome signs, across the GTA.",
  category: "Event decor and styling",
  schemaType: "LocalBusiness",
  area: "Greater Toronto Area, ON",
  siteUrl: "https://sd-events-gta-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#b08d45" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Event decor and styling in the GTA",
    headline: "Dholki, mehndi and wedding decor",
    subhead: "SD Events creates event decor and styling across the Greater Toronto Area: themed dholki setups, mehndi stages, wedding and nikkah backdrops, and custom Urdu welcome signs. Now booking decor for 2027. DM or email to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/sdevents.gta" },
    images: [
      { src: "/images/post-10.jpg", alt: "A colourful 90s themed dholki stage with bright drapes, tinsel and floor seating by SD Events", width: 1320, height: 1760 },
      { src: "/images/post-2.jpg", alt: "A pink and green draped backdrop with florals and white seating by SD Events", width: 720, height: 1280 },
      { src: "/images/post-9.jpg", alt: "A draped mehndi stage with colourful hanging garlands and floor cushions by SD Events", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Themed dholki setups, including 90s and Strawberry Matcha themes",
    "Mehndi stages",
    "Wedding and nikkah backdrops",
    "Custom Urdu welcome signs",
  ],

  about: {
    title: "Welcome to SD Events",
    body: [
      "At SD Events, we believe every celebration deserves a beautiful and memorable setup. From intimate gatherings to special milestones, we help bring your vision to life with elegant decor and thoughtful details across the Greater Toronto Area.",
      "Our setups include nostalgic 90s themed dholki decor, a Strawberry Matcha themed dholki in soft pinks and pistachio greens, mehndi stages that blend vibrant cultural details with a modern feel, and custom Urdu welcome signs designed to elevate your entrance. Now booking decor for 2027.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A draped mehndi stage with colourful hanging garlands and floor cushions by SD Events", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Decor and styling",
    variant: "list",
    showPrices: false,
    priceNote: "DM or email to book. Now booking decor for 2027.",
    groups: [
      {
        title: "Setups",
        items: [
          { name: "Dholki setups", description: "Themed dholki decor, including 90s inspired and Strawberry Matcha themed dholki setups." },
          { name: "Mehndi stages", description: "Mehndi setups that blend vibrant cultural details with a modern, luxurious feel." },
          { name: "Wedding and nikkah backdrops", description: "Backdrops for weddings, nikkah, engagements, receptions and bridal showers." },
          { name: "Custom Urdu welcome signs", description: "Welcome signage designed to elevate your entrance and create a timeless photo moment." },
        ],
      },
    ],
    footnote: "Serving the Greater Toronto Area. DM or email sdevents.gta@gmail.com to book.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-3.jpg", width: 1320, height: 2347, alt: "A backdrop of hanging yellow and pink flower garlands above white seating by SD Events", caption: "A floral garland backdrop", href: "https://www.instagram.com/p/DfpU9dYBVdM/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A pink and green draped backdrop with florals and white seating by SD Events", caption: "A Strawberry Matcha themed dholki", href: "https://www.instagram.com/p/DfvsUlQBBys/" },
      { src: "/images/post-9.jpg", width: 720, height: 1280, alt: "A draped mehndi stage with colourful hanging garlands and floor cushions by SD Events", caption: "A mehndi stage", href: "https://www.instagram.com/p/DaDzgWxvUqA/" },
      { src: "/images/post-10.jpg", width: 1320, height: 1760, alt: "A colourful 90s themed dholki stage with bright drapes and floor seating by SD Events", caption: "A 90s themed dholki", href: "https://www.instagram.com/p/DaCFrFLlXiq/" },
      { src: "/images/post-8.jpg", width: 720, height: 1280, alt: "A mehndi stage with colourful hanging garlands, carved chairs and floral stools by SD Events", caption: "A mehndi stage with floral stools", href: "https://www.instagram.com/p/DaS4z0ruTrj/" },
      { src: "/images/post-11.jpg", width: 1320, height: 1760, alt: "A colourful dholki setup with hanging garlands and floor cushions by SD Events", caption: "A colourful dholki setup", href: "https://www.instagram.com/p/DaCFrFLlXiq/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sdevents.gta",
    embeds: ["https://www.instagram.com/p/DaCFrFLlXiq/", "https://www.instagram.com/p/DfvsUlQBBys/", "https://www.instagram.com/p/DaDzgWxvUqA/"],
  },

  order: {
    label: "How to book",
    title: "Book your decor",
    intro: "DM to book or email sdevents.gta@gmail.com with your event type and date. Now booking decor for 2027. Serving the Greater Toronto Area.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi SD Events! I would like to inquire about event decor.\nEvent type:\nDate:\nCity:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sdevents.gta" },
      { label: "Email sdevents.gta@gmail.com", href: "mailto:sdevents.gta@gmail.com" },
    ],
    note: "Greater Toronto Area.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM us on Instagram or email sdevents.gta@gmail.com to book." },
    { q: "Where do you work?", a: "Across the Greater Toronto Area." },
    { q: "What do you create?", a: "Dholki setups, mehndi stages, wedding and nikkah backdrops, and custom Urdu welcome signs." },
  ],

  contact: {
    title: "Contact",
    area: "Greater Toronto Area, ON",
    email: "sdevents.gta@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sdevents.gta/" },
    ],
  },

  seo: {
    title: "SD Events | Dholki, mehndi and wedding decor in the GTA",
    description: "GTA event decor and styling for themed dholki setups, mehndi stages, wedding and nikkah backdrops, and custom Urdu welcome signs. DM or email to book.",
    keywords: ["SD Events", "dholki decor GTA", "mehndi decor Toronto", "Urdu welcome sign GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
