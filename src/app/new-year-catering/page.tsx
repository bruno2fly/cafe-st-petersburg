import type { Metadata } from "next";
import { siteData } from "@/lib/site-data";
import { NewYearCateringLanding } from "@/components/holiday/NewYearCateringLanding";

const URL = `${siteData.siteUrl}/new-year-catering`;
const TITLE = "New Year's Eve Catering 2027 · Holiday Feast To Go | Café St. Petersburg";
const DESC =
  "Bring the New Year's Eve feast home: Classic $95 or Premium $120 per person holiday menus with Olivier, Shuba, Chicken Tabaka, Roast Duck, Rack of Lamb and more. Order by Dec 29, pickup Dec 31, 3–5 PM in Newton Centre. Call (617) 762-7830.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  other: { "content-language": "ru, en" },
  openGraph: {
    type: "website",
    url: URL,
    title: "Праздничный стол на Новый год · Café St. Petersburg",
    description: "Classic $95 · Premium $120 за человека. Оливье, шуба, голубцы, утка с яблоками, каре баранины. Заказы до 29 декабря, выдача 31 декабря 15:00–17:00. (617) 762-7830",
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    images: [{ url: `${siteData.siteUrl}/holiday/catering_hero_ru.jpg`, width: 1600, height: 835 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "New Year's Eve Feast To Go",
  description: DESC,
  image: [`${siteData.siteUrl}/holiday/catering_hero_en.jpg`, `${siteData.siteUrl}/holiday/catering_menu_en.jpg`],
  brand: { "@type": "Brand", name: "Café St. Petersburg" },
  offers: [
    { "@type": "Offer", name: "Classic menu (per person)", price: 95, priceCurrency: "USD", availability: "https://schema.org/InStock", url: URL },
    { "@type": "Offer", name: "Premium menu (per person)", price: 120, priceCurrency: "USD", availability: "https://schema.org/InStock", url: URL },
  ],
};

export default function NewYearCateringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NewYearCateringLanding />
    </>
  );
}
