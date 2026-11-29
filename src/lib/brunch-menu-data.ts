// Weekend Brunch (Sat & Sun from 11 AM). Prices per Toast, Nov 2026.
import type { MenuItem } from "./menu-data";

export type SimpleSection = { id: string; title: string; intro?: string; items: MenuItem[] };

export const brunchSections: SimpleSection[] = [
  {
    id: "brunch-morning",
    title: "Morning Plates",
    intro: "Saturday & Sunday, from 11 AM.",
    items: [
      {
        name: "Draniki · Potato Pancakes",
        price: 14,
        description:
          "Four crispy potato pancakes, golden outside and tender inside — like latkes. Served sizzling in a cast-iron pan with sour cream. Add smoked salmon +$7 · Add herring +$5",
      },
      {
        name: "Knyazheskiy Eggs",
        price: 16,
        image: "/images/brunch-new/skillet-eggs.jpg",
        description:
          "Two sunny-side-up eggs with crumbled brynza and fresh scallions. Served with house-made Borodinsky rye bread. Add Sardelka sausage +$5",
      },
      {
        name: "Kupecheskiy Eggs with Kielbasa",
        price: 18,
        image: "/images/brunch-new/hero-skillet-eggs.jpg",
        description:
          "Two eggs with flame-seared Polish kielbasa, sautéed tomatoes and scallions. Served with Borodinsky rye bread.",
      },
    ],
  },
  {
    id: "brunch-pancakes",
    title: "Pancakes & Sweets",
    items: [
      {
        name: "Oladushki",
        price: 14,
        image: "/images/menu-new/oladushki.jpg",
        description: "Fluffy golden mini pancakes, soft and buttery. Add berry preserves, honey or condensed milk +$1",
      },
      {
        name: "Syrniki ★",
        price: 18,
        image: "/images/food/Cafe St. Petersburg_syrniki_01092025_070.jpg",
        description:
          "Pan-seared farmer’s-cheese pancakes with a caramelized crust and a creamy, lightly sweet center. With sour cream and berry preserves.",
      },
      {
        name: "Vareniki with Cherry",
        price: 19,
        image: "/images/menu-new/cherry-vareniki.jpg",
        description: "Handmade dumplings filled with sweet-tart cherries, finished with butter and house-made berry sauce.",
      },
    ],
  },
  {
    id: "brunch-favorites",
    title: "Favorites from the Main Menu",
    items: [
      { name: "Buckwheat", price: 10 },
      { name: "Classic Garden Salad", price: 16 },
      { name: "Borscht ★", price: 19, image: "/images/food/borscht.jpg" },
      { name: "Solyanka", price: 19, image: "/images/food/solyanka-new.jpg" },
      { name: "Handmade Vareniki", price: 24, image: "/images/food/Cafe St. Petersburg_mushroom vareniki_01092025_035.jpg" },
      { name: "Handmade Pelmeni ★", price: 26, image: "/images/food/Cafe St. Petersburg_pelmeni_01092025_045.jpg" },
      { name: "Baked Salmon", price: 35, image: "/images/food/Cafe St. Petersburg_salmon_01092025_061.jpg" },
    ],
  },
];
