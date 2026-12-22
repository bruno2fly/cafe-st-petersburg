import type { Metadata } from "next";
import Image from "next/image";
import { siteData } from "@/lib/site-data";
import { HolidayCatering, LocationLine } from "@/components/holiday/HolidayCatering";
import { ORDER_PHONE, ORDER_TEL } from "@/lib/holiday-data";

const URL = `${siteData.siteUrl}/new-year-catering`;
const TITLE = "New Year's Eve Catering 2027 · Holiday Feast To Go | Café St. Petersburg";
const DESC =
  "Bring the New Year's Eve feast home: Classic $95 or Premium $120 holiday menus with Olivier, Shuba, Chicken Tabaka, Roast Duck, Rack of Lamb and more. Order by Dec 29, pickup Dec 31, 3–5 PM in Newton Centre. Call (617) 762-7830.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: "New Year's Eve Feast To Go · Café St. Petersburg",
    description: DESC,
    images: [{ url: `${siteData.siteUrl}/holiday/catering_hero_en.jpg`, width: 1736, height: 906 }],
  },
};

const PHOTOS = [
  { src: "/images/food/olivier-salad.jpg", name: "Olivier Salad" },
  { src: "/images/menu-new/herring-fur-coat.jpg", name: "Shuba · Herring Under a Fur Coat" },
  { src: "/images/food/golubtsy-stuffed-cabbage.jpg", name: "Stuffed Cabbage Rolls" },
  { src: "/images/menu-new/pirozhki.jpg", name: "Meat Pirozhki" },
  { src: "/images/menu-new/chicken-tabaka.jpg", name: "Chicken Tabaka" },
  { src: "/images/food/cafe-st-pete-rack-of-lamb.png", name: "Rack of Lamb (Premium)" },
  { src: "/images/menu-new/smoked-eel-salad.jpg", name: "Eel Salad (Premium)" },
  { src: "/images/menu-new/napoleon-cake.jpg", name: "Napoleon Cake · our gift" },
];

const STEPS = [
  { n: "1", t: "Call us", d: `Call ${ORDER_PHONE} and choose Classic or Premium. Minimum 6 guests.` },
  { n: "2", t: "Order by Dec 29", d: "We cook everything fresh for your table. Orders close on December 29." },
  { n: "3", t: "Pick up Dec 31, 3–5 PM", d: "At 57 Union St, Newton Centre. Entrance next to Santander Bank." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "New Year's Eve Feast To Go",
  description: DESC,
  image: [`${siteData.siteUrl}/holiday/catering_hero_en.jpg`, `${siteData.siteUrl}/holiday/catering_menu_en.jpg`],
  brand: { "@type": "Brand", name: "Café St. Petersburg" },
  offers: [
    { "@type": "Offer", name: "Classic menu", price: 95, priceCurrency: "USD", availability: "https://schema.org/InStock", url: URL },
    { "@type": "Offer", name: "Premium menu", price: 120, priceCurrency: "USD", availability: "https://schema.org/InStock", url: URL },
  ],
};

export default function NewYearCateringPage() {
  return (
    <div className="bg-[#FBF8F1] pb-24 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-[#0f4a2c]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.08]"
          style={{ backgroundImage: "radial-gradient(#c9a24f 1.3px, transparent 1.3px)", backgroundSize: "24px 24px" }}
        />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1.15fr] lg:py-20">
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24f]">✦ New Year&apos;s Eve Feast 2027 ✦</p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Can&apos;t join us? We&apos;ll bring the celebration to you!
            </h1>
            <p className="mt-4 text-lg text-white/85">
              A full Eastern European New Year&apos;s table, cooked by our chefs and ready to pick up on December 31.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <span className="rounded-full bg-[#7a1f2b] px-4 py-2 font-serif text-lg font-bold text-[#f1d38a]">Classic $95</span>
              <span className="rounded-full bg-[#7a1f2b] px-4 py-2 font-serif text-lg font-bold text-[#f1d38a]">Premium $120</span>
            </div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-white/80">
              Order by Dec 29 · Pickup Dec 31, 3–5 PM · Minimum 6 guests
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={ORDER_TEL}
                className="glow-btn rounded-full bg-[#c9a24f] px-8 py-4 text-center text-lg font-bold text-[#0f4a2c] shadow-lg transition hover:brightness-110"
              >
                📞 Call to order {ORDER_PHONE}
              </a>
              <a
                href="#new-year-catering"
                className="rounded-full border border-white/50 px-8 py-4 text-center text-lg font-semibold text-white transition hover:bg-white/10"
              >
                See the menus ↓
              </a>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/holiday/catering_hero_en.jpg"
              alt="Café St. Petersburg New Year's Eve feast: Olivier salad, eel salad and rack of lamb"
              width={1736}
              height={906}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full rounded-2xl shadow-2xl ring-1 ring-[#c9a24f]/50"
            />
          </div>
        </div>
      </header>

      {/* Photo strip */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-[#0f4a2c] sm:text-4xl">What&apos;s on your table</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-[#2C1810]/70">
          The classics everyone waits for all year, made in our kitchen.
        </p>
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
          {PHOTOS.map((p) => (
            <figure key={p.src} className="w-[62%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#c9a24f]/30 sm:w-auto">
              <div className="relative aspect-square">
                <Image src={p.src} alt={`${p.name}, Café St. Petersburg`} fill sizes="(max-width: 640px) 62vw, 25vw" className="object-cover" />
              </div>
              <figcaption className="px-3 py-2 text-center text-sm font-semibold text-[#0f4a2c]">{p.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-[#2C1810]/50">Photos show dishes from our restaurant menu; catering portions are packed to go.</p>
      </section>

      {/* Menus (EN/RU) */}
      <HolidayCatering compact />

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-[#0f4a2c]">How to order</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-[#c9a24f]/40">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0f4a2c] font-serif text-xl font-bold text-[#c9a24f]">{s.n}</span>
              <h3 className="mt-3 font-serif text-xl font-bold text-[#0f4a2c]">{s.t}</h3>
              <p className="mt-1 text-sm text-[#2C1810]/75">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/holiday/new-year-catering-menu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-[#0f4a2c] px-7 py-3 font-semibold text-[#0f4a2c] transition hover:bg-[#0f4a2c] hover:text-white"
          >
            📄 Open the menu (PDF, EN/RU)
          </a>
          <a href="/holiday/new-year-catering-menu.pdf" download className="text-sm font-medium text-[#0f4a2c] underline underline-offset-2">
            Download PDF
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate mt-12 overflow-hidden bg-[#0f4a2c] py-14 text-center">
        <Image src="/images/menu-new/table-served.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">Spots are limited. Order your feast today.</h2>
          <p className="mt-2 text-white/80">Orders close December 29. Pickup December 31, 3–5 PM.</p>
          <a
            href={ORDER_TEL}
            className="glow-btn mt-6 inline-block rounded-full bg-[#c9a24f] px-10 py-4 text-lg font-bold text-[#0f4a2c] shadow-lg"
          >
            📞 Call to order {ORDER_PHONE}
          </a>
          <div className="mt-6 flex justify-center">
            <LocationLine light />
          </div>
        </div>
      </section>

      {/* Mobile sticky call bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#c9a24f]/40 bg-[#0f4a2c]/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-[1fr_auto] gap-2">
          <a href={ORDER_TEL} className="glow-btn rounded-full bg-[#c9a24f] py-3 text-center font-bold text-[#0f4a2c]">
            📞 Call to order
          </a>
          <a href="#new-year-catering" className="rounded-full border border-white/40 px-4 py-3 text-center text-sm font-semibold text-white">
            Menus
          </a>
        </div>
      </div>

      <style>{`
        @keyframes nyGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(201,162,79,.55); } 50% { box-shadow: 0 0 22px 4px rgba(201,162,79,.55); } }
        .glow-btn { animation: nyGlow 2.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .glow-btn { animation: none; } }
      `}</style>
    </div>
  );
}
