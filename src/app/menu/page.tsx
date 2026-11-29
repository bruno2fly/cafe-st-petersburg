"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { siteData } from "@/lib/site-data";
import { menuChapters, type MenuItem } from "@/lib/menu-data";
import { brunchSections } from "@/lib/brunch-menu-data";
import { drinkSections, type DrinkItem, type DrinkSection } from "@/lib/drinks-data";

type Tab = "kitchen" | "bar" | "brunch";

const TABS: { id: Tab; label: string; sub: string }[] = [
  { id: "kitchen", label: "Kitchen", sub: "Lunch & dinner" },
  { id: "bar", label: "Bar", sub: "Cocktails, vodka, wine" },
  { id: "brunch", label: "Brunch", sub: "Sat & Sun from 11 AM" },
];

const GREEN = "#0C2E1D";
const GOLD = "#C4A35A";
const tel = `tel:${siteData.phone.replace(/\D/g, "")}`;

function formatPrice(item: MenuItem) {
  return item.priceLabel ?? `$${item.price}`;
}

function splitStar(name: string) {
  const fav = name.includes("★");
  return { name: name.replace(/\s*★\s*/g, " ").trim(), fav };
}

function FavBadge() {
  return (
    <span className="ml-2 inline-flex translate-y-[-2px] items-center rounded-full bg-[#C4A35A]/15 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-[#8a6d2c]">
      ★ Favorite
    </span>
  );
}

function DishCard({ item }: { item: MenuItem }) {
  const { name, fav } = splitStar(item.name);
  const price = formatPrice(item);
  if (item.image) {
    return (
      <article className="group flex gap-4 rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(12,46,29,0.06),0_8px_24px_-12px_rgba(12,46,29,0.18)] ring-1 ring-[#0C2E1D]/5 sm:flex-col sm:gap-0 sm:p-0 sm:overflow-hidden">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
          <Image
            src={item.image}
            alt={`${name} at Café St. Petersburg`}
            fill
            sizes="(max-width: 640px) 112px, (max-width: 1280px) 45vw, 380px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col sm:p-5">
          <h3 className="font-serif text-[17px] font-semibold leading-snug text-[#0C2E1D] sm:text-xl">
            {name}
            {fav && <FavBadge />}
          </h3>
          {item.description && (
            <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-[#2C1810]/70 sm:line-clamp-none sm:text-sm">
              {item.description}
            </p>
          )}
          <p className="mt-auto whitespace-pre-line pt-2 text-[15px] font-semibold text-[#0C2E1D] sm:text-base">{price}</p>
        </div>
      </article>
    );
  }
  return (
    <article className="flex items-start justify-between gap-4 border-b border-dashed border-[#0C2E1D]/15 py-4">
      <div className="min-w-0">
        <h3 className="font-serif text-[17px] font-semibold leading-snug text-[#0C2E1D] sm:text-lg">
          {name}
          {fav && <FavBadge />}
        </h3>
        {item.description && <p className="mt-1 text-[13px] leading-relaxed text-[#2C1810]/70 sm:text-sm">{item.description}</p>}
      </div>
      <p className="shrink-0 whitespace-pre-line text-right text-[15px] font-semibold text-[#0C2E1D]">{price}</p>
    </article>
  );
}

function FoodSection({ id, title, intro, items }: { id: string; title: string; intro?: string; items: MenuItem[] }) {
  const withImg = items.filter((i) => i.image);
  const noImg = items.filter((i) => !i.image);
  return (
    <section id={id} data-section className="scroll-mt-[150px] pt-10 first:pt-6 sm:pt-14">
      <SectionHeading title={title} intro={intro} />
      {withImg.length > 0 && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {withImg.map((it) => (
            <DishCard key={it.name} item={it} />
          ))}
        </div>
      )}
      {noImg.length > 0 && (
        <div className="mt-3 grid sm:grid-cols-2 sm:gap-x-10">
          {noImg.map((it) => (
            <DishCard key={it.name} item={it} />
          ))}
        </div>
      )}
    </section>
  );
}

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <h2 className="font-serif text-2xl font-bold text-[#0C2E1D] sm:text-3xl">{title}</h2>
        <span className="h-px flex-1 bg-gradient-to-r from-[#C4A35A]/60 to-transparent" />
      </div>
      {intro && <p className="mt-2 max-w-2xl text-sm text-[#2C1810]/65">{intro}</p>}
    </div>
  );
}

function DrinkRow({ item, wine }: { item: DrinkItem; wine?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-dashed border-[#0C2E1D]/15 py-3">
      <div className="min-w-0">
        <p className="font-medium text-[#0C2E1D]">
          {item.name}
          {item.signature && <span className="ml-1 text-[#C4A35A]">★</span>}
        </p>
        {item.description && <p className="mt-0.5 text-[13px] leading-relaxed text-[#2C1810]/65">{item.description}</p>}
      </div>
      {wine ? (
        <div className="grid shrink-0 grid-cols-2 gap-3 text-right text-sm font-semibold text-[#0C2E1D]">
          <span className="w-12">{item.glass ?? "—"}</span>
          <span className="w-12">{item.bottle ?? "—"}</span>
        </div>
      ) : (
        <p className="shrink-0 text-right text-[15px] font-semibold text-[#0C2E1D]">{item.price}</p>
      )}
    </div>
  );
}

function DrinkBlock({ section }: { section: DrinkSection }) {
  const wine = section.kind === "wine";
  const groups = section.subsections ?? [{ items: section.items }];
  return (
    <section id={section.id} data-section className="scroll-mt-[150px] pt-10 first:pt-6 sm:pt-14">
      <SectionHeading title={section.title} intro={section.intro} />
      {groups.map((g, i) => (
        <div key={g.title ?? i} className="mt-3">
          {(g.title || wine) && (
            <div className="mt-4 flex items-end justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a6d2c]">{g.title ?? ""}</h3>
              {wine && (
                <div className="grid grid-cols-2 gap-3 text-right text-[10px] font-semibold uppercase tracking-wider text-[#2C1810]/50">
                  <span className="w-12">Glass</span>
                  <span className="w-12">Bottle</span>
                </div>
              )}
            </div>
          )}
          <div className={section.kind === "list" ? "grid sm:grid-cols-2 sm:gap-x-10" : ""}>
            {g.items.map((it) => (
              <DrinkRow key={it.name} item={it} wine={wine} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function MenuPage() {
  const [tab, setTab] = useState<Tab>("kitchen");
  const [active, setActive] = useState<string>("");
  const chipsRef = useRef<HTMLDivElement>(null);

  // Allow deep links: /menu?tab=bar or /menu#bar
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tab") ?? window.location.hash.slice(1);
    if (q === "bar" || q === "drinks") setTab("bar");
    else if (q === "brunch") setTab("brunch");
  }, []);

  const chips = useMemo(() => {
    if (tab === "bar") return drinkSections.map((s) => ({ id: s.id, title: s.title }));
    if (tab === "brunch") return brunchSections.map((s) => ({ id: s.id, title: s.title }));
    return menuChapters.map((c) => ({ id: c.id, title: c.title }));
  }, [tab]);

  useEffect(() => {
    setActive(chips[0]?.id ?? "");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-160px 0px -60% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [chips]);

  // keep the active chip visible in the horizontal strip
  useEffect(() => {
    const el = chipsRef.current?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const switchTab = (t: Tab) => {
    setTab(t);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", t);
    url.hash = "";
    window.history.replaceState(null, "", url.toString());
    document.getElementById("menu-top")?.scrollIntoView({ behavior: "smooth" });
  };

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    setActive(id);
  };

  const heroImg = tab === "bar" ? "/images/menu-new/bar.jpg" : tab === "brunch" ? "/images/menu-new/oladushki.jpg" : "/images/menu-new/dining-room.jpg";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F9F6F0] pb-24 lg:pb-0">
      {/* Hero */}
      <header className="relative isolate overflow-hidden" style={{ background: GREEN }}>
        <Image src={heroImg} alt="Café St. Petersburg dining room" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0C2E1D]/40 via-[#0C2E1D]/70 to-[#0C2E1D]" />
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 text-center sm:px-6 sm:pb-12 sm:pt-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: GOLD }}>
            Café St. Petersburg · Newton Centre
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-6xl">Our Menu</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
            Eastern European kitchen, a full bar with house-infused vodkas, and weekend brunch. Browse, pick your
            favorites, and book a table.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={siteData.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 text-sm font-semibold text-[#0C2E1D] shadow-lg transition hover:brightness-105"
              style={{ background: GOLD }}
            >
              Reserve a Table
            </a>
            <a href={tel} className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Call {siteData.phone}
            </a>
          </div>
        </div>
      </header>

      <div id="menu-top" className="scroll-mt-16" />

      {/* Sticky: tabs + section chips */}
      <div className="sticky top-[64px] z-30 border-b border-[#0C2E1D]/10 bg-[#F9F6F0]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <div role="tablist" className="grid grid-cols-3 gap-1 rounded-full bg-[#0C2E1D]/[0.06] p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => switchTab(t.id)}
                className={`rounded-full px-2 py-2 text-sm font-semibold transition sm:py-2.5 sm:text-base ${
                  tab === t.id ? "bg-[#0C2E1D] text-white shadow" : "text-[#0C2E1D]/70 hover:text-[#0C2E1D]"
                }`}
              >
                {t.label}
                <span className={`hidden text-xs font-normal sm:block ${tab === t.id ? "text-white/70" : "text-[#0C2E1D]/50"}`}>{t.sub}</span>
              </button>
            ))}
          </div>
        </div>
        <div ref={chipsRef} className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none]">
          {chips.map((c) => (
            <button
              key={c.id}
              data-chip={c.id}
              onClick={() => goTo(c.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition ${
                active === c.id
                  ? "border-[#C4A35A] bg-[#C4A35A] text-[#0C2E1D]"
                  : "border-[#0C2E1D]/15 bg-white text-[#0C2E1D]/80 hover:border-[#C4A35A]"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        {tab === "kitchen" &&
          menuChapters.map((c) => <FoodSection key={c.id} id={c.id} title={c.title} intro={c.storyIntro} items={c.items} />)}

        {tab === "brunch" && brunchSections.map((s) => <FoodSection key={s.id} {...s} />)}

        {tab === "bar" && (
          <>
            <div className="relative mt-6 overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/9] sm:aspect-[21/8]">
                <Image src="/images/menu-new/bar.jpg" alt="The bar at Café St. Petersburg" fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
              </div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="max-w-md font-serif text-lg text-white sm:text-2xl">
                  Signature cocktails, house-infused vodkas served ice-cold, and wines from around the world.
                </p>
              </div>
            </div>
            {drinkSections.map((s) => (
              <DrinkBlock key={s.id} section={s} />
            ))}
            <p className="mt-6 text-xs text-[#2C1810]/60">Must be 21+ with valid ID to order alcohol.</p>
          </>
        )}

        <div className="mt-10 space-y-2 border-t border-[#0C2E1D]/10 pt-6 text-xs leading-relaxed text-[#2C1810]/60">
          <p>★ House favorite. Prices subject to change.</p>
          <p>
            Before placing your order, please inform your server if a person in your party has a food allergy. An 18%
            gratuity is added for parties of 6 or more. Consuming raw or undercooked meats, poultry, seafood, shellfish,
            or eggs may increase your risk of foodborne illness.
          </p>
        </div>
      </main>

      {/* Desktop CTA */}
      <section className="relative isolate hidden overflow-hidden lg:block" style={{ background: GREEN }}>
        <Image src="/images/menu-new/table-served.jpg" alt="Table set at Café St. Petersburg" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="font-serif text-3xl font-bold text-white">Hungry yet?</h2>
          <p className="mt-2 text-white/80">Book a table, or call us to order. Celebrating? Ask about bottle service and private events.</p>
          <div className="mt-6 flex justify-center gap-4">
            <a href={siteData.reservationUrl} target="_blank" rel="noopener noreferrer" className="rounded-full px-8 py-3.5 font-semibold text-[#0C2E1D]" style={{ background: GOLD }}>
              Reserve a Table
            </a>
            <a href={tel} className="rounded-full border border-white/50 px-8 py-3.5 font-semibold text-white hover:bg-white/10">
              Call to Order
            </a>
          </div>
        </div>
      </section>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0C2E1D]/10 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <a href={tel} className="rounded-full border border-[#0C2E1D]/20 py-3 text-center text-sm font-semibold text-[#0C2E1D]">
            📞 Call to Order
          </a>
          <a
            href={siteData.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full py-3 text-center text-sm font-semibold text-white"
            style={{ background: GREEN }}
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </div>
  );
}
