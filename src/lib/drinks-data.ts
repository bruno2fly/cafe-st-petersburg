// Bar menu. Source: Drinks Menu PDF (Nov 2026). Prices subject to change.
export type DrinkItem = {
  name: string;
  price?: string;
  glass?: string;
  bottle?: string;
  description?: string;
  signature?: boolean;
};

export type DrinkSection = {
  id: string;
  title: string;
  kind: "described" | "list" | "wine";
  intro?: string;
  items: DrinkItem[];
  subsections?: { title?: string; items: DrinkItem[] }[];
};

export const drinkSections: DrinkSection[] = [
  {
    "id": "cocktails",
    "title": "Signature Cocktails",
    "kind": "described",
    "items": [
      {
        "name": "Lermont",
        "price": "$16",
        "description": "Whiskey, pine-cone syrup, lemon, egg white and bitters. Silky foam, citrus and a gentle forest-pine sweetness. Contains egg",
        "signature": true
      },
      {
        "name": "Spicy “Rassol” Martini",
        "price": "$15",
        "description": "Crop cucumber vodka with pepperoncini and pickle brine. Savory, salty and a little spicy — a true Eastern European dirty martini."
      },
      {
        "name": "Buryak",
        "price": "$15",
        "description": "Black-currant-infused vodka, pomegranate juice and beet syrup. Deep ruby, berry-tart and earthy.",
        "signature": true
      },
      {
        "name": "Akhmatova",
        "price": "$17",
        "description": "Hendrick’s gin, elderberry liqueur and Lillet. Floral, elegant and lightly sweet."
      },
      {
        "name": "Komsomolka’s Tears",
        "price": "$15",
        "description": "Ketel One vodka, lavender, mint, lemonade and pine-cone extract. Bright, herbal and refreshing."
      },
      {
        "name": "Shot “Borshch”",
        "price": "$15",
        "description": "Beluga vodka with evaporated borscht, simple syrup and fresh onion juice — served the traditional way, with bread and salt. Contains gluten",
        "signature": true
      },
      {
        "name": "Blackberry Gin Gimlet",
        "price": "$16",
        "description": "Gin, lime and fresh blackberries. Tart, juicy and crisp."
      },
      {
        "name": "Black Cherry Old Fashioned",
        "price": "$16",
        "description": "Bulleit bourbon, black-cherry syrup and orange bitters. Rich and smooth with dark fruit."
      },
      {
        "name": "Strawberry Elderflower Mule",
        "price": "$14",
        "description": "Tito’s vodka, lime, strawberry purée, mint and elderflower ginger beer. Fruity with a ginger kick."
      },
      {
        "name": "Tangy Passion Margarita",
        "price": "$16",
        "description": "Ghost (chili-infused) tequila, passion fruit and lime. Tropical, tangy and spicy."
      },
      {
        "name": "Red Sangria",
        "price": "$15",
        "description": "Red wine, brandy and fresh fruit. Easy-drinking and fruity."
      },
      {
        "name": "Death After Midday",
        "price": "$14",
        "description": "Absinthe topped with champagne. Anise, bubbles and a bit of danger."
      }
    ]
  },
  {
    "id": "dessert-cocktails",
    "title": "Dessert Cocktails",
    "kind": "described",
    "items": [
      {
        "name": "Espresso Martini",
        "price": "$17",
        "description": "Stoli vanilla vodka, Kahlúa, Baileys and fresh espresso. Creamy, rich and energizing. Contains milk"
      },
      {
        "name": "Pear Martini",
        "price": "$15",
        "description": "Gin, pear purée, lemon and vanilla bean. Soft, fruity and fragrant."
      },
      {
        "name": "Rosemary Peach Martini",
        "price": "$16",
        "description": "Grey Goose, rosemary syrup, lime and peach nectar. Juicy with an herbal finish."
      }
    ]
  },
  {
    "id": "infused",
    "title": "House-Infused",
    "kind": "list",
    "intro": "Made in-house and served ice-cold — a Russian tradition. Best with a pickle or a bite of salo.",
    "items": [
      {
        "name": "Cranberry Vodka",
        "price": "$12"
      },
      {
        "name": "Horseradish Vodka",
        "price": "$12"
      },
      {
        "name": "Honey Pepper Vodka",
        "price": "$12"
      },
      {
        "name": "Ginger Vodka",
        "price": "$12"
      },
      {
        "name": "Black Currant Vodka",
        "price": "$12"
      },
      {
        "name": "Black Cherry Cognac",
        "price": "$13"
      }
    ]
  },
  {
    "id": "vodka",
    "title": "Vodka",
    "kind": "list",
    "items": [
      {
        "name": "Stoli",
        "price": "$10"
      },
      {
        "name": "Absolut",
        "price": "$10"
      },
      {
        "name": "Ketel One",
        "price": "$11"
      },
      {
        "name": "Reyka",
        "price": "$11"
      },
      {
        "name": "Tito’s",
        "price": "$12"
      },
      {
        "name": "Grey Goose",
        "price": "$12"
      },
      {
        "name": "Belvedere",
        "price": "$12"
      },
      {
        "name": "Beluga",
        "price": "$13"
      }
    ]
  },
  {
    "id": "gin",
    "title": "Gin",
    "kind": "list",
    "items": [
      {
        "name": "Citadelle",
        "price": "$10"
      },
      {
        "name": "Tanqueray",
        "price": "$11"
      },
      {
        "name": "Bombay",
        "price": "$11"
      },
      {
        "name": "Bombay Sapphire",
        "price": "$12"
      },
      {
        "name": "Hendrick’s",
        "price": "$12"
      }
    ]
  },
  {
    "id": "rum",
    "title": "Rum",
    "kind": "list",
    "items": [
      {
        "name": "Bacardi",
        "price": "$10"
      },
      {
        "name": "Captain Morgan",
        "price": "$12"
      },
      {
        "name": "Goslings",
        "price": "$12"
      },
      {
        "name": "Sailor Jerry",
        "price": "$12"
      }
    ]
  },
  {
    "id": "tequila",
    "title": "Tequila",
    "kind": "list",
    "items": [
      {
        "name": "Ghost Tequila",
        "price": "$11"
      },
      {
        "name": "1800 Silver",
        "price": "$12"
      },
      {
        "name": "Don Julio Blanco",
        "price": "$13"
      },
      {
        "name": "Casamigos Blanco",
        "price": "$13"
      },
      {
        "name": "Patrón Silver",
        "price": "$13"
      },
      {
        "name": "Patrón Reposado",
        "price": "$14"
      },
      {
        "name": "Casamigos Reposado",
        "price": "$15"
      },
      {
        "name": "Patrón Añejo",
        "price": "$16"
      },
      {
        "name": "Don Julio Añejo",
        "price": "$17"
      },
      {
        "name": "Casamigos Añejo",
        "price": "$17"
      }
    ]
  },
  {
    "id": "whiskey",
    "title": "Whiskey & Bourbon",
    "kind": "list",
    "items": [
      {
        "name": "Evan Williams",
        "price": "$9"
      },
      {
        "name": "Jameson",
        "price": "$11"
      },
      {
        "name": "Four Roses",
        "price": "$11"
      },
      {
        "name": "Jack Daniel’s",
        "price": "$11"
      },
      {
        "name": "Bulleit",
        "price": "$13"
      },
      {
        "name": "Bulleit Rye",
        "price": "$13"
      },
      {
        "name": "Knob Creek",
        "price": "$13"
      },
      {
        "name": "Woodford Reserve",
        "price": "$14"
      },
      {
        "name": "Basil Hayden’s",
        "price": "$15"
      },
      {
        "name": "Blanton’s",
        "price": "$16"
      },
      {
        "name": "Hibiki",
        "price": "$18"
      }
    ]
  },
  {
    "id": "scotch",
    "title": "Scotch",
    "kind": "list",
    "items": [
      {
        "name": "Dewar’s",
        "price": "$10"
      },
      {
        "name": "Glenlivet 12",
        "price": "$14"
      },
      {
        "name": "Johnnie Walker Black",
        "price": "$14"
      },
      {
        "name": "Glenfiddich 12",
        "price": "$15"
      },
      {
        "name": "Balvenie 12",
        "price": "$16"
      },
      {
        "name": "Macallan 12 Double Cask",
        "price": "$16"
      },
      {
        "name": "Dalmore",
        "price": "$16"
      },
      {
        "name": "Lagavulin 16",
        "price": "$18"
      },
      {
        "name": "Macallan 12 Sherry Oak",
        "price": "$18"
      },
      {
        "name": "Johnnie Walker Blue",
        "price": "$50"
      }
    ]
  },
  {
    "id": "cognac",
    "title": "Cognac & Cordials",
    "kind": "list",
    "items": [
      {
        "name": "Frangelico",
        "price": "$10"
      },
      {
        "name": "Limoncello",
        "price": "$10"
      },
      {
        "name": "Disaronno",
        "price": "$11"
      },
      {
        "name": "Grand Marnier",
        "price": "$11"
      },
      {
        "name": "Hennessy VS",
        "price": "$12"
      },
      {
        "name": "Pierre Ferrand",
        "price": "$13"
      },
      {
        "name": "Rémy Martin VSOP",
        "price": "$15"
      },
      {
        "name": "Hennessy VSOP",
        "price": "$15"
      }
    ]
  },
  {
    "id": "wine",
    "title": "Wine",
    "kind": "wine",
    "intro": "Glass / bottle. A dash means bottle only.",
    "subsections": [
      {
        "title": "Red",
        "items": [
          {
            "name": "Lyeth Cabernet Sauvignon",
            "glass": "$12",
            "bottle": "$38",
            "description": "Full-bodied, blackcurrant & oak"
          },
          {
            "name": "Velvet Devil Merlot",
            "glass": "$12",
            "bottle": "$42",
            "description": "Smooth, plum & dark chocolate"
          },
          {
            "name": "St. Francis Red Blend",
            "glass": "$13",
            "bottle": "$45",
            "description": "Juicy, ripe berries & spice"
          },
          {
            "name": "Crios Malbec",
            "glass": "$13",
            "bottle": "$45",
            "description": "Bold, blackberry & violet"
          },
          {
            "name": "Meiomi Pinot Noir",
            "glass": "$14",
            "bottle": "$50",
            "description": "Silky, red cherry & mocha"
          }
        ]
      },
      {
        "title": "White & Rosé",
        "items": [
          {
            "name": "Bartenura Moscato d’Asti",
            "glass": "$11",
            "bottle": "$40",
            "description": "Sweet & lightly sparkling"
          },
          {
            "name": "Aqua de Venus Pinot Grigio",
            "glass": "$12",
            "bottle": "$38",
            "description": "Light, crisp & refreshing"
          },
          {
            "name": "Raeburn Chardonnay",
            "glass": "$12",
            "bottle": "$40",
            "description": "Buttery, vanilla & baked apple"
          },
          {
            "name": "Bex Riesling",
            "glass": "$13",
            "bottle": "$45",
            "description": "Off-dry, peach & honeysuckle"
          },
          {
            "name": "Kim Crawford Sauvignon Blanc",
            "glass": "$14",
            "bottle": "$50",
            "description": "Zesty, passion fruit & citrus"
          },
          {
            "name": "Notorious Rosé",
            "glass": "$14",
            "bottle": "$55",
            "description": "Dry, strawberry & watermelon"
          }
        ]
      },
      {
        "title": "Sparkling",
        "items": [
          {
            "name": "Chloe Prosecco",
            "glass": "$11",
            "bottle": "$40",
            "description": "Crisp, green apple & pear"
          },
          {
            "name": "Bouvet Brut Rosé",
            "glass": "$13",
            "bottle": "$43",
            "description": "Elegant, red berries"
          },
          {
            "name": "Ruffino Prosecco, split 187 ml",
            "glass": "—",
            "bottle": "$12"
          }
        ]
      }
    ],
    "items": []
  },
  {
    "id": "georgian-wine",
    "title": "Georgian Wine",
    "kind": "wine",
    "intro": "Georgia has made wine for 8,000 years — aged in qvevri, large clay jars buried in the ground. Natural, earthy, unlike any other wine on Earth.",
    "subsections": [
      {
        "items": [
          {
            "name": "Didebuli Sachino · red",
            "glass": "$12",
            "bottle": "$40",
            "description": "Light, fruity and easy-drinking — cherry, plum, subtle earthy notes. Village Kareli, Kakheti"
          },
          {
            "name": "Didebuli Amber Rkatsiteli · orange",
            "glass": "$14",
            "bottle": "$45",
            "description": "Bright and crisp — peach, apricot, lemon, gentle tannins. Village Kvareli, Kakheti"
          },
          {
            "name": "Chelti Kisi 2024 · white",
            "glass": "$14",
            "bottle": "$45",
            "description": "Crisp and refreshing — bright citrus, clean elegant finish. Village Shilda, Kakheti"
          },
          {
            "name": "Chelti Tsinandali 2024 · white",
            "glass": "$15",
            "bottle": "$52",
            "description": "Smooth dry white — tropical fruit, balanced acidity. Village Shilda, Kakheti"
          },
          {
            "name": "Chelti Saperavi 2021 · red",
            "glass": "$15",
            "bottle": "$52",
            "description": "Dry, full-bodied — ripe blackberry, plum, smooth tannins. Village Shilda, Kakheti"
          },
          {
            "name": "Chelti Rkatsiteli Qvevri 2023 · amber",
            "glass": "$16",
            "bottle": "$58",
            "description": "Traditional amber wine — pear, honey, warm spices, long finish. Village Shilda, Kakheti"
          },
          {
            "name": "Chelti Kindzmarauli 2024 · semi-sweet red",
            "glass": "$18",
            "bottle": "$65",
            "description": "Naturally semi-sweet — rich cherry, blackberry & plum. Village Shilda, Kakheti"
          },
          {
            "name": "Winery Pi Saperavi 2022 · red",
            "glass": "—",
            "bottle": "$78",
            "description": "Smooth, medium-bodied dry red — dark berries, pepper, chocolate, smoky notes. Akura, Kakheti"
          }
        ]
      }
    ],
    "items": []
  },
  {
    "id": "beer",
    "title": "Beer & Cider",
    "kind": "list",
    "items": [
      {
        "name": "Heineken 0.0 · non-alcoholic",
        "price": "$6"
      },
      {
        "name": "Harpoon IPA",
        "price": "$8"
      },
      {
        "name": "Sam Adams Lager",
        "price": "$8"
      },
      {
        "name": "Corona Extra",
        "price": "$8"
      },
      {
        "name": "Sapporo",
        "price": "$8"
      },
      {
        "name": "High Noon",
        "price": "$8"
      },
      {
        "name": "Pilsner Urquell",
        "price": "$9"
      },
      {
        "name": "Paulaner Hefe-Weizen",
        "price": "$9"
      },
      {
        "name": "Castle Island White",
        "price": "$9"
      },
      {
        "name": "Strongbow Cider",
        "price": "$9"
      },
      {
        "name": "Obolon · Ukrainian lager",
        "price": "$11"
      },
      {
        "name": "Baltica 3 · classic lager",
        "price": "$11"
      },
      {
        "name": "Notch IPA",
        "price": "$12"
      }
    ]
  },
  {
    "id": "mocktails",
    "title": "Mocktails",
    "kind": "described",
    "items": [
      {
        "name": "Virgin Mojito",
        "price": "$9",
        "description": "Lime, mint and soda."
      },
      {
        "name": "Virgin Pear Mule",
        "price": "$9",
        "description": "Pear, lime and ginger beer."
      },
      {
        "name": "Virgin Bloody Mary",
        "price": "$10",
        "description": "Tomato, spice and lemon."
      },
      {
        "name": "Virgin Spicy Mango Margarita",
        "price": "$10",
        "description": "Mango, lime and a chili kick."
      }
    ]
  },
  {
    "id": "coffee-tea",
    "title": "Coffee & Tea",
    "kind": "list",
    "items": [
      {
        "name": "Espresso",
        "price": "$4"
      },
      {
        "name": "Americano",
        "price": "$4"
      },
      {
        "name": "Black Tea · Earl Grey / English Breakfast",
        "price": "$4"
      },
      {
        "name": "Green Tea · Jasmine",
        "price": "$4"
      },
      {
        "name": "Herbal Tea · Chamomile / Mint",
        "price": "$4"
      },
      {
        "name": "Cappuccino",
        "price": "$6"
      },
      {
        "name": "Sea-Buckthorn Tea · teapot",
        "price": "$15"
      }
    ]
  },
  {
    "id": "soft-drinks",
    "title": "Soft Drinks",
    "kind": "list",
    "items": [
      {
        "name": "Tarhun · tarragon soda",
        "price": "$4"
      },
      {
        "name": "Coca-Cola · Diet Coke · Sprite · Ginger Ale",
        "price": "$4"
      },
      {
        "name": "Juice · cranberry, apple, peach, orange",
        "price": "$5"
      },
      {
        "name": "Homemade Kompot · glass / pitcher",
        "price": "$5 / $17"
      },
      {
        "name": "Saratoga Water · 12 oz / 20 oz",
        "price": "$5 / $7"
      }
    ]
  }
];

/** Numeric price for schema.org (first $ amount). */
export function priceNumber(p?: string): number | undefined {
  const m = p?.match(/\$(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : undefined;
}
