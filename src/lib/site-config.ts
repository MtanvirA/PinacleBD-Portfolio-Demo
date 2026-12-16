const isPreview = process.env.VERCEL_ENV === "preview";
const resolvedUrl =
  isPreview && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : (process.env.NEXT_PUBLIC_SITE_URL ?? "https://pinnaclebd.ltd");

export const siteConfig = {
  name: "Pinnacle BD",
  legalName: "Pinnacle BD Ltd",
  isPreview,
  url: resolvedUrl,
  description:
    "Pinnacle BD builds and operates Amazon FBA, Walmart, eBay, and TikTok Shop stores for owners who want marketplace margin without day-to-day operations.",
  contact: {
    email: "ceo@pinnaclebd.ltd",
    usPhone: "+1 516 201 9703",
    usPhoneHref: "tel:+15162019703",
    bdPhone: "+880 1323 229966",
    bdPhoneHref: "tel:+8801323229966",
    bdWhatsAppHref: "https://wa.me/8801323229966",
    usAddress: "2346 William St, Cheektowaga, NY 14206, USA",
    bdAddress: "Khorshed Tower, 3rd Floor, Choto Bongram, Rajshahi 6201, Bangladesh",
  },
  marketplaces: [
    "Amazon FBA",
    "Walmart",
    "eBay",
    "TikTok Shop",
  ] as const,
  investmentTiers: [
    { name: "Starter", investment: "$15,000" },
    { name: "Growth", investment: "$25,000" },
    { name: "Million Dollar Scale", investment: "$50,000" },
  ] as const,
} as const;
