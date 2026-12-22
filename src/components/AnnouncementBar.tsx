"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Announcement = {
  id: string;
  /** Show until the end of this date (America/New_York), YYYY-MM-DD. */
  until: string;
  text: string;
  href?: string;
  cta?: string;
};

// Add or remove announcements here. Expired ones hide automatically.
const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "nye-catering-2026",
    until: "2026-12-29",
    text: "🎄 New Year's Eve Catering: order by Dec 29, pickup Dec 31, 3–5 PM · (617) 762-7830",
    href: "/catering#new-year-catering",
    cta: "See menus",
  },
  {
    id: "thanksgiving-2026",
    until: "2026-11-26",
    text: "We're closed Thursday, Nov 26 for Thanksgiving. See you Friday from 5 PM!",
  },
  {
    id: "nye-2027",
    until: "2026-12-31",
    text: "New Year's Eve Masquerade Ball 2027 · Gala dinner, live music & show · Dec 31",
    href: "/events/new-years-eve-masquerade-ball-2027",
    cta: "See menu & tickets",
  },
];

function todayNY(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

export function AnnouncementBar() {
  const [today, setToday] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<string[]>([]);
  useEffect(() => {
    setToday(todayNY());
    try {
      setDismissed(JSON.parse(sessionStorage.getItem("ann-dismissed") || "[]"));
    } catch {}
  }, []);
  const dismiss = (id: string) => {
    const next = [...dismissed, id];
    setDismissed(next);
    try {
      sessionStorage.setItem("ann-dismissed", JSON.stringify(next));
    } catch {}
  };

  // Before hydration, render using build-time date so the bar is in the HTML for SEO.
  const now = today ?? todayNY();
  const active = ANNOUNCEMENTS.filter((a) => now <= a.until && !dismissed.includes(a.id));
  if (active.length === 0) return null;

  return (
    <div className="bg-[#0f4a2c] text-[#F5F0E8]">
      {active.map((a) => (
        <div
          key={a.id}
          className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-[#c9a24f]/30 py-2 pl-4 pr-10 text-center text-[13px] leading-snug last:border-b-0 sm:text-sm"
        >
          <span>{a.text}</span>
          {a.href && (
            <Link href={a.href} className="font-semibold text-[#c9a24f] underline underline-offset-2 hover:text-[#e0bf6e]">
              {a.cta ?? "Learn more"} →
            </Link>
          )}
          <button
            type="button"
            onClick={() => dismiss(a.id)}
            aria-label="Dismiss announcement"
            className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-lg text-white/70 hover:bg-white/10 hover:text-white"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
