import type { Metadata } from "next";
import { siteData } from "@/lib/site-data";
import { menuChapters } from "@/lib/menu-data";

const URL = `${siteData.siteUrl}/menu`;

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full menu of Café St. Petersburg in Newton Centre: Eastern European kitchen with prices and photos, bar menu with signature cocktails, house-infused vodka and wine, and weekend brunch.",
  alternates: { canonical: URL },
};

const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Food Menu",
  url: URL,
  hasMenuSection: menuChapters.map((c) => ({
    "@type": "MenuSection",
    name: c.title,
    hasMenuItem: c.items.map((it) => ({
      "@type": "MenuItem",
      name: it.name.replace(" ★", ""),
      ...(it.description ? { description: it.description } : {}),
      offers: { "@type": "Offer", price: it.price, priceCurrency: "USD" },
    })),
  })),
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }} />
      {children}
    </>
  );
}
