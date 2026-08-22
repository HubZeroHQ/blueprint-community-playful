const locale = "en-US";

/**
 * Commonry is a fictional company created for this HubZero Blueprint.
 * Every name, address, phone number, and email below is invented.
 */
export const site = {
  name: "Commonry",
  description:
    "Commonry is a member-driven community platform where people find groups worth joining, conversations worth reading, and events worth showing up to.",
  tagline: "Find your people.",

  url: "https://commonry.community",

  locale,
  ogLocale: locale.replace("-", "_"),
  contentUpdated: "2026-08-22",

  themeColor: "#6B4BF5",
  backgroundColor: "#FFF7EF",

  icon: "/icon.svg",
  icons: [
    { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  ],

  ogImage: "/og.png",

  founded: 2019,

  contact: {
    email: "hello@commonry.community",
    moderation: "moderation@commonry.community",
    press: "press@commonry.community",
    phone: "(555) 018-4420",
    phoneHref: "+15550184420",
    hours: "Monday to Friday, 9:00 AM - 5:00 PM",
    address: {
      street: "18 Kettle Row",
      district: "Portwell",
      city: "Marrowfield",
      postalCode: "40118",
    },
  },

  author: {
    name: "HubZero",
    url: "https://hubzero.in",
  },
} as const;

export const siteAddressLine = [
  site.contact.address.street,
  site.contact.address.district,
  `${site.contact.address.city} ${site.contact.address.postalCode}`,
].join(", ");
