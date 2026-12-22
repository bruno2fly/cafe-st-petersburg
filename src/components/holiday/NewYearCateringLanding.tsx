"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HolidayCatering, LocationLine } from "./HolidayCatering";
import { ORDER_PHONE, ORDER_TEL } from "@/lib/holiday-data";

type Lang = "ru" | "en";

const PHOTOS: { src: string; en: string; ru: string }[] = [
  { src: "/holiday/dishes/olivier.jpg", en: "Olivier Salad", ru: "Оливье" },
  { src: "/holiday/dishes/shuba.jpg", en: "Shuba · Herring Under a Fur Coat", ru: "Сельдь под шубой" },
  { src: "/holiday/dishes/golubtsy.jpg", en: "Stuffed Cabbage Rolls", ru: "Голубцы" },
  { src: "/holiday/dishes/chicken-tabaka.jpg", en: "Chicken Tabaka", ru: "Цыплёнок табака" },
  { src: "/holiday/dishes/eel-salad.jpg", en: "Eel Salad · Premium", ru: "Салат с угрём · Premium" },
  { src: "/holiday/dishes/rack-of-lamb.jpg", en: "Rack of Lamb · Premium", ru: "Каре баранины · Premium" },
  { src: "/holiday/dishes/syrniki.jpg", en: "Syrniki · our gift", ru: "Сырники · в подарок" },
  { src: "/holiday/dishes/napoleon.jpg", en: "Napoleon Cake · our gift", ru: "Торт «Наполеон» · в подарок" },
];

const T = {
  ru: {
    kicker: "✦ Праздничный стол · 31 декабря ✦",
    perPerson: "за человека",
    h1: "Если вы не можете прийти к нам — мы идём к вам!",
    lead: "Настоящий новогодний стол от наших поваров: салаты, горячие закуски и основные блюда. Остаётся только забрать 31 декабря.",
    terms: "Заказы до 29 декабря · Выдача 31 декабря, 15:00–17:00 · От 6 гостей",
    call: "Заказать по телефону",
    callShort: "Заказать",
    seeMenus: "Смотреть меню ↓",
    menusShort: "Меню",
    tableTitle: "Что будет на вашем столе",
    tableSub: "Любимая новогодняя классика, приготовленная на нашей кухне.",
    photoNote: "На фото блюда из меню ресторана; для кейтеринга блюда упаковываются на вынос.",
    howTitle: "Как заказать",
    steps: [
      { t: "Позвоните нам", d: `Позвоните ${ORDER_PHONE} и выберите Classic или Premium. От 6 гостей.` },
      { t: "Закажите до 29 декабря", d: "Готовим всё свежим специально для вашего стола. Приём заказов до 29 декабря." },
      { t: "Заберите 31 декабря, 15:00–17:00", d: "57 Union St, Newton Centre. Вход рядом с Santander Bank." },
    ],
    pdf: "📄 Открыть меню (PDF)",
    pdfDl: "Скачать PDF",
    finalTitle: "Количество заказов ограничено. Закажите праздничный стол сегодня!",
    finalSub: "Заказы до 29 декабря. Выдача 31 декабря, 15:00–17:00.",
    heroImg: "/holiday/catering_hero_ru.jpg",
    heroAlt: "Праздничный стол Café St. Petersburg: оливье, салат с угрём, каре баранины",
  },
  en: {
    kicker: "✦ New Year's Eve Feast 2027 ✦",
    perPerson: "per person",
    h1: "Can't join us? We'll bring the celebration to you!",
    lead: "A full Eastern European New Year's table, cooked by our chefs and ready to pick up on December 31.",
    terms: "Order by Dec 29 · Pickup Dec 31, 3–5 PM · Minimum 6 guests",
    call: "Call to order",
    callShort: "Call to order",
    seeMenus: "See the menus ↓",
    menusShort: "Menus",
    tableTitle: "What's on your table",
    tableSub: "The classics everyone waits for all year, made in our kitchen.",
    photoNote: "Photos show dishes from our restaurant menu; catering portions are packed to go.",
    howTitle: "How to order",
    steps: [
      { t: "Call us", d: `Call ${ORDER_PHONE} and choose Classic or Premium. Minimum 6 guests.` },
      { t: "Order by Dec 29", d: "We cook everything fresh for your table. Orders close on December 29." },
      { t: "Pick up Dec 31, 3–5 PM", d: "At 57 Union St, Newton Centre. Entrance next to Santander Bank." },
    ],
    pdf: "📄 Open the menu (PDF)",
    pdfDl: "Download PDF",
    finalTitle: "Orders are limited. Reserve your feast today.",
    finalSub: "Orders close December 29. Pickup December 31, 3–5 PM.",
    heroImg: "/holiday/catering_hero_en.jpg",
    heroAlt: "Café St. Petersburg New Year's Eve feast: Olivier salad, eel salad and rack of lamb",
  },
};

export function NewYearCateringLanding() {
  const [lang, setLang] = useState<Lang>("ru");

  // ?lang=en (or #en) opens the English version; choice is remembered for the visit.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem("nyc-lang");
    } catch {}
    const pick = q === "en" || q === "ru" ? q : saved === "en" || saved === "ru" ? saved : null;
    if (pick) setLang(pick as Lang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      sessionStorage.setItem("nyc-lang", lang);
    } catch {}
  }, [lang]);

  const t = T[lang];
  const ru = lang === "ru";

  const Toggle = ({ dark = false }: { dark?: boolean }) => (
    <div
      role="group"
      aria-label="Language / Язык"
      className={`inline-flex rounded-full p-1 text-sm font-bold ${dark ? "bg-white/10 ring-1 ring-[#c9a24f]/60" : "bg-white ring-1 ring-[#c9a24f]/60"}`}
    >
      {(["ru", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-4 py-1.5 transition ${
            lang === l ? "bg-[#c9a24f] text-[#0f4a2c]" : dark ? "text-white/80 hover:text-white" : "text-[#0f4a2c]"
          }`}
        >
          {l === "ru" ? "RU" : "EN"}
        </button>
      ))}
    </div>
  );

  return (
    <div className="bg-[#FBF8F1] pb-24 lg:pb-0" lang={lang}>
      {/* Hero */}
      <header className="relative isolate min-h-[88svh] overflow-hidden bg-black lg:min-h-0">
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src="/holiday/catering-hero.mp4"
          poster="/holiday/catering-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/45 to-black/75 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/50 lg:to-black/30" />
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
          <div className="flex justify-end">
            <Toggle dark />
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:px-6 sm:pb-14 lg:grid-cols-[1fr_1.15fr] lg:pb-20 lg:pt-4">
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24f]">{t.kicker}</p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.6)] sm:text-5xl lg:text-6xl">{t.h1}</h1>
            <p className="mt-4 text-lg text-white/85">{t.lead}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <span className="rounded-full bg-[#7a1f2b] px-4 py-2 font-serif text-lg font-bold text-[#f1d38a]">Classic $95</span>
              <span className="rounded-full bg-[#7a1f2b] px-4 py-2 font-serif text-lg font-bold text-[#f1d38a]">Premium $120</span>
              <span className="self-center text-sm font-semibold text-white/85">{t.perPerson}</span>
            </div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-white/80">{t.terms}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={ORDER_TEL}
                className="glow-btn rounded-full bg-[#c9a24f] px-8 py-4 text-center text-lg font-bold text-[#0f4a2c] shadow-lg transition hover:brightness-110"
              >
                📞 {t.call} {ORDER_PHONE}
              </a>
              <a
                href="#new-year-catering"
                className="rounded-full border border-white/50 px-8 py-4 text-center text-lg font-semibold text-white transition hover:bg-white/10"
              >
                {t.seeMenus}
              </a>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src={t.heroImg}
              alt={t.heroAlt}
              width={1600}
              height={835}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full rounded-2xl shadow-2xl ring-1 ring-[#c9a24f]/50"
            />
          </div>
        </div>
      </header>

      {/* Photo strip */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-[#0f4a2c] sm:text-4xl">{t.tableTitle}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-[#2C1810]/70">{t.tableSub}</p>
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
          {PHOTOS.map((p) => (
            <figure
              key={p.src}
              className="w-[62%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 sm:w-auto"
            >
              <div className="relative aspect-square">
                <Image src={p.src} alt={`${p.en}, Café St. Petersburg`} fill sizes="(max-width: 640px) 62vw, 25vw" className="object-contain p-2" />
              </div>
              <figcaption className="px-3 py-2 text-center text-sm font-semibold text-[#0f4a2c]">{ru ? p.ru : p.en}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-[#2C1810]/50">{t.photoNote}</p>
      </section>

      {/* Menus */}
      <div className="flex justify-center pt-10">
        <Toggle />
      </div>
      <HolidayCatering compact lang={lang} />

      {/* How to order */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-[#0f4a2c]">{t.howTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {t.steps.map((s, i) => (
            <div key={s.t} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-[#c9a24f]/40">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0f4a2c] font-serif text-xl font-bold text-[#c9a24f]">
                {i + 1}
              </span>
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
            {t.pdf}
          </a>
          <a href="/holiday/new-year-catering-menu.pdf" download className="text-sm font-medium text-[#0f4a2c] underline underline-offset-2">
            {t.pdfDl}
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate mt-12 overflow-hidden bg-black py-14 text-center">
        <Image src="/images/menu-new/table-served.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">{t.finalTitle}</h2>
          <p className="mt-2 text-white/80">{t.finalSub}</p>
          <a href={ORDER_TEL} className="glow-btn mt-6 inline-block rounded-full bg-[#c9a24f] px-10 py-4 text-lg font-bold text-[#0f4a2c] shadow-lg">
            📞 {t.call} {ORDER_PHONE}
          </a>
          <div className="mt-6 flex justify-center">
            <LocationLine light ru={ru} />
          </div>
        </div>
      </section>

      {/* Mobile sticky call bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#c9a24f]/40 bg-black/85 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-[1fr_auto_auto] gap-2">
          <a href={ORDER_TEL} className="glow-btn rounded-full bg-[#c9a24f] py-3 text-center font-bold text-[#0f4a2c]">
            📞 {t.callShort}
          </a>
          <a href="#new-year-catering" className="rounded-full border border-white/40 px-4 py-3 text-center text-sm font-semibold text-white">
            {t.menusShort}
          </a>
          <button
            type="button"
            onClick={() => setLang(ru ? "en" : "ru")}
            className="rounded-full border border-[#c9a24f]/60 px-3 py-3 text-sm font-bold text-[#c9a24f]"
            aria-label="Switch language"
          >
            {ru ? "EN" : "RU"}
          </button>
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
