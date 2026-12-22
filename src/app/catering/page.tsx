import {
  CateringHero,
  EventUnforgettable,
  OccasionGrid,
  OrderCateringCTA,
  CateringForm,
  CateringFAQ,
  GuestReviews,
  LocationMap,
} from "@/components/catering";
import Link from "next/link";
import { todayNY } from "@/lib/holiday-data";

// Re-check daily so the New Year catering block hides itself after Dec 31.
export const revalidate = 3600;

export const metadata = {
  title: "Catering",
  description:
    "Eastern European catering for events in Newton MA. Corporate lunches, weddings, private parties, and more. Order online or request a custom menu.",
};

export default function CateringPage() {
  return (
    <div>
      {todayNY() <= "2026-12-29" && (
        <Link
          href="/new-year-catering"
          className="block bg-[#0f4a2c] px-4 py-4 text-center text-white transition hover:bg-[#0c3d24]"
        >
          <span className="font-serif text-lg font-bold text-[#c9a24f]">🎄 New Year&apos;s Eve Feast To Go</span>
          <span className="ml-2 text-sm text-white/85">Classic $95 · Premium $120 per person · order by Dec 29 · See the menus →</span>
        </Link>
      )}
      <CateringHero />
      <EventUnforgettable />
      <OccasionGrid />
      <OrderCateringCTA />
      <CateringForm />
      <CateringFAQ />
      <GuestReviews />
      <LocationMap />
    </div>
  );
}
