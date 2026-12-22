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
import { HolidayCatering } from "@/components/holiday/HolidayCatering";
import { todayNY } from "@/lib/holiday-data";

// Re-check daily so the New Year catering block hides itself after Dec 31.
export const revalidate = 3600;

export const metadata = {
  title: "Catering · New Year's Eve Catering Menus",
  description:
    "New Year's Eve catering in Newton MA: Classic $95 and Premium $120 holiday menus, minimum 6 guests, order by Dec 29, pickup Dec 31, 3–5 PM. Plus Eastern European catering for any event.",
};

export default function CateringPage() {
  return (
    <div>
      {todayNY() <= "2026-12-31" && <HolidayCatering />}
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
