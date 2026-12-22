"use client";

import { useState } from "react";
import Image from "next/image";
import { cateringMenus, ORDER_PHONE, ORDER_TEL, OPENTABLE_URL, HOLIDAY_LOCATION } from "@/lib/holiday-data";

const GOLD = "#c9a24f";
const GREEN = "#0f4a2c";

export function HolidayCatering({
  compact = false,
  lang: controlledLang,
}: {
  compact?: boolean;
  lang?: "en" | "ru";
}) {
  const [ownLang, setLang] = useState<"en" | "ru">("en");
  const lang = controlledLang ?? ownLang;
  const t = cateringMenus[lang];
  const ru = lang === "ru";

  return (
    <section id="new-year-catering" className="relative overflow-hidden bg-[#FBF8F1]">
      {/* subtle pine & sparkle accents, pure CSS/SVG */}
      <PineCorner className="pointer-events-none absolute -left-6 -top-6 w-40 opacity-70 sm:w-56" />
      <PineCorner className="pointer-events-none absolute -right-6 -top-6 w-40 -scale-x-100 opacity-70 sm:w-56" />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
        {!controlledLang && <div className="flex justify-center">
          <div role="group" aria-label="Language" className="inline-flex rounded-full border border-[#c9a24f]/60 bg-white p-1 text-sm font-semibold">
            {(["en", "ru"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-4 py-1.5 transition ${lang === l ? "text-white" : "text-[#0f4a2c]"}`}
                style={lang === l ? { background: GREEN } : undefined}
              >
                {l === "en" ? "EN" : "RU"}
              </button>
            ))}
          </div>
        </div>}

        {compact ? (
          <h2 className="mt-6 text-center font-serif text-3xl font-bold text-[#0f4a2c] sm:text-4xl">{ru ? "Меню праздничного стола" : "The New Year's Eve menus"}</h2>
        ) : (
          <>
        <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: GOLD }}>
          {ru ? "Праздничный стол · 31 декабря" : "New Year's Eve Feast 2027 · December 31"}
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl text-center font-serif text-3xl font-bold leading-tight sm:text-5xl" style={{ color: GREEN }}>
          {ru ? "Если вы не можете прийти к нам — мы идём к вам!" : "Can't join us? We'll bring the celebration to you!"}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] font-medium text-[#2C1810]/80 sm:text-lg">{t.order}</p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={ORDER_TEL}
            className="w-full rounded-full px-8 py-4 text-center text-lg font-bold text-white shadow-lg transition hover:brightness-110 sm:w-auto"
            style={{ background: GREEN }}
          >
            📞 {ru ? "Заказать" : "Call to order"} {ORDER_PHONE}
          </a>
        </div>

          </>
        )}
        <p className="mx-auto mt-3 max-w-2xl text-center text-[15px] font-medium text-[#2C1810]/80">{compact ? t.order : null}</p>

        {/* Menu cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {t.menus.map((m) => (
            <article key={m.name} className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8" style={{ borderColor: `${GOLD}66` }}>
              <div className="flex items-baseline justify-between gap-3 rounded-xl px-4 py-3 text-white" style={{ background: "#7a1f2b" }}>
                <h2 className="font-serif text-2xl font-bold uppercase tracking-wide">{m.name}</h2>
                <span className="text-right font-serif text-3xl font-bold" style={{ color: "#f1d38a" }}>${m.price}<span className="ml-1 font-sans text-xs font-semibold uppercase text-white/80">{ru ? "/ чел." : "/ person"}</span></span>
              </div>
              {m.sections.map((s) => (
                <div key={s.title} className="mt-5">
                  <h3 className="border-b pb-1 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: GREEN, borderColor: `${GOLD}80` }}>
                    {s.title}
                  </h3>
                  <ul className="mt-2 space-y-1 text-[15px] text-[#2C1810]">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>

        {/* Gift */}
        <div className="mt-6 rounded-2xl border bg-[#EEF3EC] p-5 text-center sm:p-6" style={{ borderColor: `${GOLD}80` }}>
          <p className="font-serif text-lg font-bold uppercase tracking-wide" style={{ color: GREEN }}>
            🎁 {t.gift}
          </p>
          <p className="mt-1 text-[15px] text-[#2C1810]">{t.giftItems.join(" • ")}</p>
          <p className="mt-1 text-sm text-[#2C1810]/70">{t.giftNote}</p>
        </div>

        {/* Printable menu image */}
        <div className="mx-auto mt-10 max-w-xl">
          <a href={ru ? "/holiday/catering_menu_ru.jpg" : "/holiday/catering_menu_en.jpg"} target="_blank" rel="noopener noreferrer">
            <Image
              src={ru ? "/holiday/catering_menu_ru.jpg" : "/holiday/catering_menu_en.jpg"}
              alt={ru ? "Меню праздничного стола Café St. Petersburg" : "Café St. Petersburg New Year's Eve catering menu"}
              width={1200}
              height={1200}
              sizes="(max-width: 640px) 100vw, 576px"
              className="h-auto w-full rounded-2xl shadow-md"
            />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <a
            href={ORDER_TEL}
            className="w-full rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg sm:w-auto"
            style={{ background: GREEN }}
          >
            📞 {ru ? "Заказать" : "Call to order"} {ORDER_PHONE}
          </a>
          <LocationLine ru={ru} />
        </div>
      </div>
    </section>
  );
}

export function LocationLine({ light = false, ru = false }: { light?: boolean; ru?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-2 text-sm sm:flex-row sm:gap-4 ${light ? "text-white/85" : "text-[#2C1810]/75"}`}>
      <span>📍 {ru ? "57 Union St, Newton Centre · вход рядом с Santander Bank" : HOLIDAY_LOCATION}</span>
      <a
        href={OPENTABLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border px-5 py-2 font-semibold transition hover:bg-[#c9a24f] hover:text-[#0f4a2c]"
        style={{ borderColor: GOLD, color: light ? "#f1d38a" : GREEN }}
      >
        {ru ? "Забронировать столик" : "Reserve a Table"}
      </a>
    </div>
  );
}

function PineCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g stroke="#0f4a2c" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 20 + i * 16;
          return (
            <g key={i}>
              <line x1={x} y1={10 + i * 6} x2={x + 26} y2={40 + i * 8} />
              <line x1={x + 8} y1={8 + i * 6} x2={x - 10} y2={38 + i * 8} />
            </g>
          );
        })}
        <path d="M10 20 C 70 40, 120 70, 190 130" fill="none" strokeWidth="3" />
      </g>
      <circle cx="120" cy="96" r="9" fill="#c9a24f" opacity="0.85" />
      <circle cx="70" cy="58" r="6" fill="#c9a24f" opacity="0.7" />
      {[
        [160, 40],
        [40, 120],
        [150, 160],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`} fill="#c9a24f" opacity="0.6" />
      ))}
    </svg>
  );
}
