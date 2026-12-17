import cocktailsImg from "@/assets/cocktails.jpg";
import expDrinksImg from "@/assets/exp-drinks.jpg";
import expFoodImg from "@/assets/exp-food.jpg";
import foodGalleryImg from "@/assets/food-gallery.webp";
import miniFallbackImg from "@/assets/mini-fallback.jpg";

export type MenuTab = "drinks" | "food";

export interface RawMenuItem {
  name: string;
  price: number | [number, number];
  note?: string;
  img?: string;
  dual?: [string, string];
}

export interface MenuGroupData {
  tab: MenuTab;
  chip: string;
  heading: string;
  items: RawMenuItem[];
}

export interface MenuItem extends RawMenuItem {
  tab: MenuTab;
  group: string;
  sub: string;
  photo: boolean;
}

export interface HeroItem {
  name: string;
  cat: string;
  img: string;
  accent: string;
  desc: string;
}

export const MENU_GROUPS: MenuGroupData[] = [
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Whiskey",
    items: [
      { name: "Johnnie Walker Blue Label", price: 750, img: "bottles/johnnie-walker-blue" },
      { name: "The Dalmore 15 Year", price: 550, img: "bottles/dalmore-15" },
      { name: "The Macallan 12 Year", price: 380, img: "bottles/macallan-12" },
      { name: "Glenmorangie", price: 300, img: "bottles/glenmorangie" },
      { name: "Glenfiddich 12 Year", price: 300, img: "bottles/glenfiddich-12" },
      { name: "Suntory Toki", price: 290, img: "bottles/suntory-toki" },
      { name: "Glenlivet Founder's Reserve", price: 280, img: "bottles/glenlivet-founders" },
      { name: "Chivas Regal 12 Year", price: 280, img: "bottles/chivas-regal" },
      { name: "Johnnie Walker Black Label", price: 280, img: "bottles/johnnie-walker-black" },
      { name: "Jameson", price: 250, img: "bottles/jameson" },
      { name: "Crown Royal", price: 240, img: "bottles/crown-royal" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Vodka",
    items: [
      { name: "Kástra Elión", price: 300, img: "bottles/kastra-elion" },
      { name: "Grey Goose", price: 280, img: "bottles/grey-goose" },
      { name: "Crystal Head", price: 260, img: "bottles/crystal-head" },
      {
        name: "Cîroc",
        price: 260,
        note: "Original / Peach / Pineapple / Watermelon",
        img: "bottles/ciroc",
      },
      { name: "Belvedere", price: 260, img: "bottles/belvedere" },
      { name: "Absolut", price: 240, img: "bottles/absolut" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Cognac",
    items: [
      { name: "Hennessy XO", price: 750, img: "bottles/hennessy-xo" },
      {
        name: "D'Ussé VSOP",
        price: [16.99, 380],
        img: "bottles/dusse-vsop",
        dual: ["Pour", "Bottle"],
      },
      { name: "Courvoisier VSOP", price: 380, img: "bottles/courvoisier-vsop" },
      { name: "Hennessy VS", price: 290, img: "bottles/hennessy-vs" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Tequila",
    items: [
      { name: "Don Julio 1942 Añejo", price: 750, img: "bottles/don-julio-1942" },
      { name: "Clase Azul Reposado", price: 750, img: "bottles/clase-azul-reposado" },
      { name: "Don Julio Añejo", price: 340, img: "bottles/don-julio-anejo" },
      { name: "Don Julio Blanco", price: 340, img: "bottles/don-julio-blanco" },
      { name: "818", price: 315, note: "Silver / Reposado", img: "bottles/818-tequila" },
      { name: "Casamigos", price: 310, note: "Silver / Reposado", img: "bottles/casamigos-blanco" },
      { name: "Patrón Silver", price: 300, img: "bottles/patron-silver" },
      { name: "1800", price: 240, note: "Silver / Reposado", img: "bottles/1800-tequila" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Rum",
    items: [
      { name: "Flor de Caña Centenario 12 Year", price: 260, img: "bottles/flor-de-cana-12" },
      { name: "El Dorado 12 Year", price: 240, img: "bottles/el-dorado-12" },
      { name: "Appleton Estate 12 Year", price: 240, img: "bottles/appleton-12" },
      { name: "Wray & Nephew", price: 240, img: "bottles/wray-nephew" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Gin",
    items: [
      { name: "Hendrick's", price: 270, img: "bottles/hendricks" },
      { name: "Bombay Sapphire", price: 260, img: "bottles/bombay-sapphire" },
      { name: "Beefeater", price: 240, img: "bottles/beefeater" },
    ],
  },
  {
    tab: "drinks",
    chip: "Bottle Service",
    heading: "Bottle Service · Champagne",
    items: [
      {
        name: "Armand de Brignac Ace of Spades Brut Gold",
        price: 900,
        img: "bottles/ace-of-spades",
      },
      { name: "Dom Pérignon Brut Vintage", price: 750, img: "bottles/dom-perignon" },
      { name: "Veuve Clicquot Brut", price: 260, img: "bottles/veuve-clicquot" },
      { name: "Moët & Chandon Brut", price: 260, img: "bottles/moet-chandon" },
    ],
  },
  {
    tab: "drinks",
    chip: "Signature Cocktails",
    heading: "Signature Cocktails",
    items: [
      { name: "Between The Sheets With Hennessy", price: 21, img: "golden" },
      { name: "Mean Old Fashioned", price: 18, img: "smoky" },
      { name: "Bloody Sky", price: 17, img: "dragon" },
      { name: "Tropical Mojito", price: 17, img: "mocktail" },
      { name: "The Pink Cloud", price: 17, img: "signature" },
      { name: "Blue Lagoon", price: 17, img: "purplerain" },
    ],
  },
  {
    tab: "drinks",
    chip: "Classic Cocktails",
    heading: "Classic Cocktails",
    items: [
      { name: "Pretty in Pink", price: 17, img: "mocktail" },
      { name: "Lychee Martini", price: 17, img: "signature" },
      { name: "Lemon Drop Martini", price: 17, img: "golden" },
      { name: "Espresso Martini", price: 17, img: "smoky" },
      { name: "Old Fashioned", price: 17, img: "dragon" },
      { name: "Daiquiri", price: 17, img: "golden" },
      {
        name: "Margarita",
        price: 17,
        note: "Passion Fruit / Mango / Strawberry",
        img: "mocktail",
      },
      { name: "Cosmopolitan", price: 17, img: "signature" },
      { name: "Spicy Margarita", price: 17, img: "dragon" },
      { name: "Blue Colada", price: 17, img: "purplerain" },
      { name: "Mojito", price: 16, img: "mocktail" },
      { name: "Negroni", price: 16, img: "dragon" },
      { name: "Martini", price: 16, img: "pour" },
    ],
  },
  {
    tab: "drinks",
    chip: "Beers",
    heading: "Beers · Bottles",
    items: [
      { name: "Molson Canadian", price: 11, note: "Bottle", img: "beers/molson-canadian" },
      { name: "Coors Light", price: 11, note: "Canada · Bottle", img: "beers/coors-light" },
      { name: "Heineken", price: 11, note: "Germany · Bottle", img: "beers/heineken" },
      { name: "Stella Artois", price: 11, note: "Belgium · Bottle", img: "beers/stella-artois" },
      { name: "Modelo Especial", price: 11, note: "Mexico · Bottle", img: "beers/modelo-especial" },
      { name: "Budweiser", price: 11, note: "USA · Bottle", img: "beers/budweiser" },
      { name: "Corona", price: 11, note: "Mexico · Bottle", img: "beers/corona" },
    ],
  },
  {
    tab: "drinks",
    chip: "Beers",
    heading: "Beers · Cans",
    items: [
      {
        name: "White Claw Hard Seltzers",
        price: 12,
        note: "Natural Lime / Mango / Watermelon · Can",
        img: "beers/white-claw",
      },
      { name: "Guinness Draught", price: 12, note: "Ireland · Can", img: "beers/guinness-can" },
    ],
  },
  {
    tab: "drinks",
    chip: "Wines",
    heading: "Wines · White Wine (Glass / Bottle)",
    items: [
      {
        name: "Seasons Pinot Grigio",
        price: [13.99, 80],
        note: "Ontario",
        img: "golden",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Brancott Estate Sauvignon Blanc",
        price: [13.99, 80],
        note: "Auckland",
        img: "golden",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Toasted Head Chardonnay",
        price: [13.99, 80],
        note: "California",
        img: "golden",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Batasiolo BOSC D'la Rei Moscato",
        price: [13.99, 90],
        note: "Italy",
        img: "golden",
        dual: ["Glass", "Bottle"],
      },
    ],
  },
  {
    tab: "drinks",
    chip: "Wines",
    heading: "Wines · Rosé Wine (Glass / Bottle)",
    items: [
      {
        name: "Kim Crawford Rosé",
        price: [13.99, 80],
        note: "New Zealand",
        img: "signature",
        dual: ["Glass", "Bottle"],
      },
    ],
  },
  {
    tab: "drinks",
    chip: "Wines",
    heading: "Wines · Red Wine (Glass / Bottle)",
    items: [
      {
        name: "Commisso Rosso",
        price: [13.99, 80],
        note: "Niagara",
        img: "mocktail",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Woodbridge",
        price: [13.99, 80],
        note: "California",
        img: "mocktail",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Robert Mondavi Private Selection Cabernet Sauvignon",
        price: [13.99, 80],
        note: "California",
        img: "mocktail",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Yellow Tail Shiraz",
        price: [13.99, 80],
        note: "Australia",
        img: "mocktail",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Seasons Cabernet Merlot",
        price: [13.99, 80],
        note: "Ontario",
        img: "mocktail",
        dual: ["Glass", "Bottle"],
      },
    ],
  },
  {
    tab: "drinks",
    chip: "Wines",
    heading: "Wines · Prosecco (Glass / Bottle)",
    items: [
      { name: "Bottega Vino dei Poeti", price: 80, note: "Italy · Bottle", img: "golden" },
      {
        name: "Prosecco DOC Ruffino Prosecco",
        price: [13.99, 80],
        note: "Italy",
        img: "golden",
        dual: ["Glass", "Bottle"],
      },
      {
        name: "Bottega Brut Rosé",
        price: [13.99, 80],
        note: "Italy",
        img: "signature",
        dual: ["Glass", "Bottle"],
      },
    ],
  },
  {
    tab: "drinks",
    chip: "Mocktails",
    heading: "Mocktails",
    items: [
      { name: "Virgin Bloody Sky", price: 13, img: "dragon" },
      { name: "Virgin Blue Lagoon", price: 13, img: "purplerain" },
      { name: "Virgin Mojito", price: 13, img: "mocktail" },
      { name: "Virgin Tropical Mojito", price: 13, img: "mocktail" },
    ],
  },
  {
    tab: "food",
    chip: "Shareables",
    heading: "Shareables",
    items: [
      { name: "Calamari - Lemon Garlic", price: 23, img: "calamari" },
      {
        name: "Tacos",
        price: 21,
        note: "Add Chicken / Beef (+$6), Shrimp (+$8)",
        img: "tacos",
      },
      {
        name: "Nachos (Veg)",
        price: 23.5,
        note: "Add Chicken / Beef (+$6), Shrimp (+$8)",
        img: "nachos",
      },
      {
        name: "Wings",
        price: 24,
        note: "Honey Garlic / BBQ / Honey Hot / Habanero Peach / Sweet Chilli Lime / Plain",
        img: "nachos",
      },
    ],
  },
  {
    tab: "food",
    chip: "Featured",
    heading: "Featured",
    items: [{ name: "Chicken Sandwich", price: 24, note: "Add Fries (+$4)", img: "tacos" }],
  },
  {
    tab: "food",
    chip: "Make Your Own",
    heading: "Make Your Own",
    items: [
      {
        name: "Penne Arrabiata",
        price: 18.5,
        note: "Add Chicken / Spiced Beef (+$6), Shrimp (+$8)",
        img: "pasta",
      },
      {
        name: "Fettuccine Alfredo",
        price: 18.5,
        note: "Add Chicken / Beef (+$6), Shrimp (+$8)",
        img: "pasta",
      },
    ],
  },
  {
    tab: "food",
    chip: "Platters",
    heading: "Platters",
    items: [{ name: "Grilled Chicken, Creamy Slaw, Veggie Rice", price: 27, img: "calamari" }],
  },
  {
    tab: "food",
    chip: "Shakes & Desserts",
    heading: "Shakes & Desserts",
    items: [
      { name: "Red Velvet Cake", price: 13.5, img: "red-velvet-cake" },
      { name: "Chocolate Cake", price: 13.5, img: "chocolate-cake" },
      { name: "Chocolate Mousse", price: 13.5, img: "chocolate-mousse" },
    ],
  },
  {
    tab: "food",
    chip: "Add Ons",
    heading: "Add Ons",
    items: [
      {
        name: "Truffle Fries",
        price: 17,
        note: "Option: Add Chicken · Paired with dishes; not sold separately",
        img: "truffle-fries",
      },
      {
        name: "Loaded Fries",
        price: 17,
        note: "Option: Add Chicken · Paired with dishes; not sold separately",
        img: "loaded-fries",
      },
      {
        name: "Onion Rings",
        price: 12,
        note: "Paired with dishes; not sold separately",
        img: "onion-rings",
      },
      {
        name: "Rice & Beans",
        price: 9,
        note: "Paired with dishes; not sold separately",
        img: "rice-beans",
      },
      {
        name: "Fries",
        price: 9,
        note: "Paired with dishes; not sold separately",
        img: "fries",
      },
      {
        name: "Hot Sauce",
        price: 3,
        note: "Paired with dishes; not sold separately",
        img: "hot-sauce",
      },
      {
        name: "Salsa",
        price: 3,
        note: "Paired with dishes; not sold separately",
        img: "salsa",
      },
      {
        name: "Coleslaw",
        price: 3,
        note: "Paired with dishes; not sold separately",
        img: "coleslaw",
      },
    ],
  },
];

export const ITEMS_BY_NAME: Record<string, MenuItem> = {};
MENU_GROUPS.forEach((g) => {
  g.items.forEach((it) => {
    ITEMS_BY_NAME[it.name] = {
      ...it,
      tab: g.tab,
      group: g.chip,
      sub: g.heading,
      photo: g.chip === "Bottle Service" || g.chip === "Beers",
    };
  });
});

export const HERO_ITEMS: HeroItem[] = [
  {
    name: "Between The Sheets With Hennessy",
    cat: "Signature Cocktail",
    img: "golden",
    accent: "Hennessy",
    desc: "A signature pour from the Fume list — turn the table, or note it on your chit.",
  },
  {
    name: "Mean Old Fashioned",
    cat: "Signature Cocktail",
    img: "smoky",
    accent: "Old Fashioned",
    desc: "Our signature take, served the Fume way under gold and violet.",
  },
  {
    name: "Bloody Sky",
    cat: "Signature Cocktail",
    img: "dragon",
    accent: "Sky",
    desc: "Deep red and dramatic — a signature of the house.",
  },
  {
    name: "Tropical Mojito",
    cat: "Signature Cocktail",
    img: "mocktail",
    accent: "Mojito",
    desc: "Bright and tall, made for the late room.",
  },
  {
    name: "The Pink Cloud",
    cat: "Signature Cocktail",
    img: "signature",
    accent: "Pink Cloud",
    desc: "Soft colour, slow smoke, signature serve.",
  },
  {
    name: "Blue Lagoon",
    cat: "Signature Cocktail",
    img: "purplerain",
    accent: "Lagoon",
    desc: "Cool violet-blue over ice — a signature pour.",
  },
  {
    name: "Calamari - Lemon Garlic",
    cat: "Shareables",
    img: "calamari",
    accent: "Lemon Garlic",
    desc: "From the shareables — note it on your chit for the table.",
  },
  {
    name: "Chicken Sandwich",
    cat: "Featured",
    img: "tacos",
    accent: "Sandwich",
    desc: "The featured plate. Add Fries (+$4) — ask your server.",
  },
];

export function fmtPrice(n: number): string {
  return "$" + (n % 1 ? n.toFixed(2) : n);
}

export function fmtCents(c: number): string {
  return "$" + (c / 100).toFixed(2);
}

export function priceCents(n: number): number {
  return Math.round(n * 100);
}

export function chitKey(name: string, variant?: string): string {
  return variant ? `${name} — ${variant}` : name;
}

const IMAGE_FALLBACKS: Record<string, string> = {
  golden: expDrinksImg,
  smoky: cocktailsImg,
  dragon: expDrinksImg,
  mocktail: cocktailsImg,
  signature: expDrinksImg,
  purplerain: cocktailsImg,
  pour: cocktailsImg,
  calamari: foodGalleryImg,
  tacos: expFoodImg,
  nachos: foodGalleryImg,
  pasta: foodGalleryImg,
  "red-velvet-cake": foodGalleryImg,
  "chocolate-cake": foodGalleryImg,
  "chocolate-mousse": foodGalleryImg,
  "truffle-fries": expFoodImg,
  "loaded-fries": expFoodImg,
  "onion-rings": expFoodImg,
  "rice-beans": expFoodImg,
  fries: expFoodImg,
  "hot-sauce": expFoodImg,
  salsa: expFoodImg,
  coleslaw: expFoodImg,
};

export function getFallbackImage(imgKey?: string): string {
  if (!imgKey) return miniFallbackImg;
  return IMAGE_FALLBACKS[imgKey] || miniFallbackImg;
}
