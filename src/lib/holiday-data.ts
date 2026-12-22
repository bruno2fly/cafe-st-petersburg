// New Year 2027 holiday campaign. Everything here hides itself after its date.
export const OPENTABLE_URL = "https://www.opentable.com/r/cafe-st-petersburg-newton-center";
export const ORDER_PHONE = "(617) 762-7830";
export const ORDER_TEL = "tel:+16177627830";
export const HOLIDAY_LOCATION = "57 Union St, Newton Centre · entrance next to Santander Bank";

/** Last day (America/New_York, YYYY-MM-DD) the whole holiday campaign shows. */
export const HOLIDAY_CAMPAIGN_UNTIL = "2027-01-16";

export type HolidayCard = {
  id: string;
  title: string;
  dateLabel: string;
  /** Show until the end of this NY date (YYYY-MM-DD). */
  until: string;
  image: string;
  imageFit?: "cover" | "contain";
  bullets: string[];
  href: string;
  cta: string;
  external?: boolean;
};

export const holidayCards: HolidayCard[] = [
  {
    id: "catering",
    title: "New Year's Eve Catering",
    dateLabel: "Order by Dec 29 · Pickup Thu Dec 31, 3–5 PM",
    until: "2026-12-29",
    image: "/holiday/catering_menu_en.jpg",
    imageFit: "contain",
    bullets: ["Classic $95 · Premium $120", "Minimum 6 guests", "Gift: Napoleon cake, syrniki & chicken broth"],
    href: "/new-year-catering",
    cta: "See the menus",
  },
  {
    id: "kids-xmas",
    title: "Christmas Carnival for Kids",
    dateLabel: "Sun Dec 27 · 12:00 PM",
    until: "2026-12-27",
    image:
      "https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1198181088%2F3004228937633%2F1%2Foriginal.20261117-182546?crop=focalpoint&fit=crop&w=940&auto=format%2Ccompress&q=75&sharp=10&fp-x=0.5&fp-y=0.5&s=f85f4b688dacb3d4f2a497ba6e6bcd96",
    bullets: ["Santa, the Grinch & Snow Queen", "Ages 4+ · kids' lunch & a gift", "$79 · two kids $149"],
    href: "https://www.eventbrite.com/e/2004964262080?aff=oddtdtcreator",
    cta: "Get Tickets",
    external: true,
  },
  {
    id: "nye",
    title: "New Year's Eve Masquerade Ball 2027",
    dateLabel: "Thu Dec 31 · 9:00 PM – 2:00 AM",
    until: "2026-12-31",
    image:
      "https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1197656884%2F3004228937633%2F1%2Foriginal.20261110-051516?crop=focalpoint&fit=crop&w=940&auto=format%2Ccompress&q=75&sharp=10&fp-x=0.5&fp-y=0.5&s=729eb4bbd5a2c100879df40b6d06e0ec",
    bullets: ["Gala dinner, live music & show", "Contests & photo booth", "Masquerade / formal attire"],
    href: "https://www.eventbrite.com/e/2004631979213?aff=oddtdtcreator",
    cta: "Buy Gala Tickets",
    external: true,
  },
  {
    id: "lobster-jan2",
    title: "The Party Continues! Whole Lobster + Beer $20",
    dateLabel: "Sat Jan 2 · from 11 AM · party from 7:30 PM",
    until: "2027-01-02",
    image: "/holiday/lobster_party.jpg",
    bullets: ["Whole lobster + a beer for $20", "Live music, dancing & contests from 7:30 PM", "Photo booth"],
    href: "https://www.eventbrite.com/e/2007330579800?aff=oddtdtcreator",
    cta: "Get Tickets",
    external: true,
  },
  {
    id: "old-new-year",
    title: "Old New Year 2027: Movie Masquerade",
    dateLabel: "Fri Jan 15 · 7:30 PM",
    until: "2027-01-15",
    image:
      "https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1198644958%2F3004228937633%2F1%2Foriginal.20261124-222215?crop=focalpoint&fit=crop&w=940&auto=format%2Ccompress&q=75&sharp=10&fp-x=0.487&fp-y=0.193&s=760b8d9e4da6683c1dbb26b9f679a30a",
    bullets: ["Costume party: classic Soviet film comedies", "Festive dinner included", "$85 + tax · prize for the best costume"],
    href: "https://www.eventbrite.com/e/2005427047283?aff=oddtdtcreator",
    cta: "Get Tickets",
    external: true,
  },
];

export function todayNY(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

export function activeHolidayCards(today = todayNY()): HolidayCard[] {
  if (today > HOLIDAY_CAMPAIGN_UNTIL) return [];
  return holidayCards.filter((c) => today <= c.until);
}

export const cateringMenus = {
  en: {
    order: "Order by December 29 · Minimum 6 guests · Pickup December 31, 3–5 PM",
    gift: "Our gift with each menu",
    giftItems: ["Napoleon Cake", "Syrniki (12 pcs)", "Chicken Broth"],
    giftNote: "Your New Year's Day breakfast, on us.",
    menus: [
      {
        name: "Classic",
        price: 95,
        sections: [
          { title: "Cold Appetizers", items: ["Olivier Salad · 600 g", "Shuba (Layered Herring Salad) · 600 g", "Meat / Chicken Aspic"] },
          { title: "Hot Appetizers", items: ["Stuffed Cabbage Rolls · 10 pcs", "Chicken Crepes · 6 pcs", "Meat Pirozhki · 6 pcs"] },
          { title: "Main Courses", items: ["Chicken Tabaka", "Roast Duck with Apples", "Buckwheat", "Roasted Potatoes"] },
        ],
      },
      {
        name: "Premium",
        price: 120,
        sections: [
          { title: "Cold Appetizers", items: ["Olivier Salad", "Shuba (Layered Herring Salad)", "Eel Salad", "Sturgeon Aspic"] },
          { title: "Hot Appetizers", items: ["Stuffed Cabbage Rolls", "Chicken Crepes · 6 pcs", "Boyar-Style Meat Pirozhki · 6 pcs"] },
          { title: "Main Courses", items: ["Rack of Lamb", "Roast Duck with Apples", "Buckwheat", "Roasted Potatoes"] },
        ],
      },
    ],
  },
  ru: {
    order: "Заказы до 29 декабря · От 6 гостей · Выдача 31 декабря, 15:00–17:00",
    gift: "В подарок к каждому меню",
    giftItems: ["Торт «Наполеон»", "Сырники (12 шт.)", "Куриный бульон"],
    giftNote: "Завтрак 1 января — от нас.",
    menus: [
      {
        name: "Classic",
        price: 95,
        sections: [
          { title: "Холодные закуски", items: ["Оливье · 600 г", "Сельдь под шубой · 600 г", "Мясной / куриный холодец"] },
          { title: "Горячие закуски", items: ["Голубцы · 10 шт.", "Блины с курицей · 6 шт.", "Пирожки с мясом · 6 шт."] },
          { title: "Основные блюда", items: ["Цыплёнок табака", "Утка с яблоками", "Гречка", "Запечённый картофель"] },
        ],
      },
      {
        name: "Premium",
        price: 120,
        sections: [
          { title: "Холодные закуски", items: ["Оливье", "Сельдь под шубой", "Салат с угрём", "Заливное из осетрины"] },
          { title: "Горячие закуски", items: ["Голубцы", "Блины с курицей · 6 шт.", "Пирожки с мясом по-боярски · 6 шт."] },
          { title: "Основные блюда", items: ["Каре баранины", "Утка с яблоками", "Гречка", "Запечённый картофель"] },
        ],
      },
    ],
  },
};
