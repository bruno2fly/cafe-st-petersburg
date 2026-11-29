import type { Metadata } from "next";
import Link from "next/link";
import { siteData } from "@/lib/site-data";
import { drinkSections, priceNumber, type DrinkItem } from "@/lib/drinks-data";

const TITLE = "Drinks & Bar Menu | Cafe St. Petersburg, Newton Centre";
const DESCRIPTION =
  "Cocktails, house-infused vodka, Georgian wine, beer and zero-proof drinks at Cafe St. Petersburg in Newton Centre. Live music Thursday to Saturday.";
const URL = `${siteData.siteUrl}/drinks`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", url: URL, siteName: "Café St. Petersburg", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function menuJsonLd() {
  const toItem = (it: DrinkItem) => {
    const price = priceNumber(it.price ?? it.glass ?? it.bottle);
    return {
      "@type": "MenuItem",
      name: it.name,
      ...(it.description ? { description: it.description } : {}),
      ...(price !== undefined ? { offers: { "@type": "Offer", price, priceCurrency: "USD" } } : {}),
    };
  };
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Drinks & Bar Menu",
    url: URL,
    hasMenuSection: drinkSections.map((s) => ({
      "@type": "MenuSection",
      name: s.title,
      hasMenuItem: [...s.items, ...(s.subsections?.flatMap((x) => x.items) ?? [])].map(toItem),
    })),
  };
}

function Star() {
  return (
    <span className="ml-1.5 text-[#C4A35A]" title="House favorite" aria-label="House favorite">
      ★
    </span>
  );
}

function DescribedItem({ it }: { it: DrinkItem }) {
  return (
    <article className="py-4">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-lg font-bold text-[#2C1810] sm:text-xl">
          {it.name}
          {it.signature && <Star />}
        </h3>
        <span className="shrink-0 font-semibold text-[#C4A35A]">{it.price}</span>
      </div>
      {it.description && <p className="mt-1 max-w-[560px] text-sm text-[#2C1810]/85 sm:text-[15px]">{it.description}</p>}
    </article>
  );
}

function ListItem({ it }: { it: DrinkItem }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-dotted border-[#2C1810]/15 py-2">
      <span className="text-[#2C1810]">
        {it.name}
        {it.signature && <Star />}
      </span>
      <span className="shrink-0 font-semibold text-[#C4A35A]">{it.price}</span>
    </div>
  );
}

function WineItem({ it }: { it: DrinkItem }) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 border-b border-dotted border-[#2C1810]/15 py-3">
      <div>
        <p className="font-semibold text-[#2C1810]">{it.name}</p>
        {it.description && <p className="text-sm text-[#2C1810]/75">{it.description}</p>}
      </div>
      <span className="w-12 text-right font-semibold text-[#C4A35A]">{it.glass}</span>
      <span className="w-12 text-right font-semibold text-[#C4A35A]">{it.bottle}</span>
    </div>
  );
}

export default function DrinksPage() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd()) }} />

      <header className="bg-[#F9F6F0] px-4 py-12 text-center sm:py-16">
        <h1 className="font-serif text-4xl font-bold text-[#2C1810] sm:text-5xl">Drinks</h1>
        <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#C4A35A]">
          Cocktails · House-Infused Vodka · Wine · Georgian Wine · Beer
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-[#2C1810]/85">
          Our bar pours house-infused vodka made the old way, Eastern European cocktails you will not find elsewhere in
          Boston, and one of the few Georgian wine lists in the area. A Russian restaurant bar and vodka bar in Newton,
          open Thursday to Sunday in Newton Centre, with{" "}
          <Link href="/events" className="font-medium text-[#3B5323] underline underline-offset-2">
            live music
          </Link>{" "}
          Thursday through Saturday. Hungry too? See our{" "}
          <Link href="/menu" className="font-medium text-[#3B5323] underline underline-offset-2">
            food menu
          </Link>
          .
        </p>
      </header>

      {/* Section nav: sticky horizontal strip */}
      <nav
        aria-label="Drinks sections"
        className="sticky top-[64px] z-40 border-b border-[#2C1810]/10 bg-[#F9F6F0]/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {drinkSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-[#2C1810]/80 transition hover:bg-[#3B5323] hover:text-white"
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        {drinkSections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-32 py-8">
            <h2 className="font-serif text-3xl font-bold text-[#2C1810]">{s.title}</h2>
            {s.intro && <p className="mt-2 max-w-2xl italic text-[#2C1810]/75">{s.intro}</p>}

            {s.kind === "described" && (
              <div className="mt-4 divide-y divide-[#2C1810]/10">
                {s.items.map((it) => (
                  <DescribedItem key={it.name} it={it} />
                ))}
              </div>
            )}

            {s.kind === "list" && (
              <div className="mt-4 grid gap-x-10 sm:grid-cols-2">
                {s.items.map((it) => (
                  <ListItem key={it.name} it={it} />
                ))}
              </div>
            )}

            {s.kind === "wine" &&
              s.subsections?.map((sub, i) => (
                <div key={sub.title ?? i} className="mt-6">
                  <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 text-xs font-semibold uppercase tracking-wider text-[#2C1810]/60">
                    <span>{sub.title ?? ""}</span>
                    <span className="w-12 text-right">Glass</span>
                    <span className="w-12 text-right">Bottle</span>
                  </div>
                  {sub.items.map((it) => (
                    <WineItem key={it.name} it={it} />
                  ))}
                </div>
              ))}
          </section>
        ))}

        <div className="mt-8 space-y-1 border-t border-[#2C1810]/10 pt-6 text-sm text-[#2C1810]/70">
          <p>★ House favorite</p>
          <p>Please drink responsibly. Must be 21+ to order alcohol.</p>
          <p>Before ordering, please tell your server about any food allergies.</p>
          <p>Prices subject to change.</p>
        </div>
      </div>

      <section className="bg-[#3B5323] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">Celebrating?</h2>
          <p className="mt-2 text-white/90">
            Ask about bottle service for your table — champagne, vodka and Georgian wine. Planning a bigger party? See our{" "}
            <Link href="/banquet" className="font-semibold text-white underline underline-offset-2">
              banquets
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={siteData.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-md bg-white px-8 py-4 font-semibold text-[#3B5323] transition hover:bg-[#F9F6F0]"
            >
              Reserve a Table
            </a>
            <a
              href={`tel:${siteData.phone.replace(/\D/g, "")}`}
              className="inline-flex rounded-md border-2 border-white px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Call Us
            </a>
            <Link
              href="/menu"
              className="inline-flex rounded-md border-2 border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Food Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
