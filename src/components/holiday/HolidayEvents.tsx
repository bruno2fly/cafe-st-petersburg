import Image from "next/image";
import Link from "next/link";
import { activeHolidayCards } from "@/lib/holiday-data";
import { LocationLine } from "./HolidayCatering";

/** Homepage "Holiday Events" strip. Server-rendered; cards drop off after their date. */
export function HolidayEvents() {
  const cards = activeHolidayCards();
  if (cards.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[#0f4a2c] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#c9a24f 1.2px, transparent 1.2px)", backgroundSize: "22px 22px" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a24f]">✦ New Year 2027 ✦</p>
        <h2 className="mt-3 text-center font-serif text-3xl font-bold text-white sm:text-4xl">Holiday Events</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-white/75">
          Celebrate with us, or take the feast home. Seats and catering orders are limited.
        </p>

        <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-5">
          {cards.map((c) => {
            const btnClass =
              "mt-auto inline-flex w-full items-center justify-center rounded-full bg-[#c9a24f] px-5 py-3 text-sm font-bold text-[#0f4a2c] transition hover:brightness-110";
            return (
              <article
                key={c.id}
                className="flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-[#FBF8F1] shadow-xl ring-1 ring-[#c9a24f]/40 sm:w-auto"
              >
                <div className="relative aspect-[4/3] bg-[#0b3a22]">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1280px) 33vw, 20vw"
                    className={c.imageFit === "contain" ? "object-contain" : "object-cover"}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#a5832f]">{c.dateLabel}</p>
                  <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-[#0f4a2c]">{c.title}</h3>
                  <ul className="mb-4 mt-2 space-y-1 text-sm text-[#2C1810]/80">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-[#c9a24f]">✦</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  {c.external ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={btnClass}>
                      {c.cta}
                    </a>
                  ) : (
                    <Link href={c.href} className={btnClass}>
                      {c.cta}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <LocationLine light />
        </div>
      </div>
    </section>
  );
}
