import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wine,
  UtensilsCrossed,
  Search,
  QrCode,
  Sparkles,
  Download,
  Copy,
  Check,
  X,
  ExternalLink,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PublicTheme } from "@/components/ThemeSurface";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

// =============================================================================
// STRICT MENU DATA (DRINKS & FOOD - SHISHA HIDDEN)
// =============================================================================

type MainCategory = "drinks" | "food";

interface MenuItemData {
  id: string;
  name: string;
  category: MainCategory;
  subCategory: string; // e.g. Bottle Service, Shareables, etc.
  groupHeader?: string; // e.g. WHISKEY, VODKA, BOTTLES, CANS, WHITE WINE, etc.
  price: string;
  description?: string;
  note?: string;
  isVegetarian?: boolean;
}

const MENU_ITEMS: MenuItemData[] = [
  // =========================================================================
  // DRINKS: BOTTLE SERVICE
  // =========================================================================
  // --- WHISKEY ---
  { id: "b-w-1", name: "Johnnie Walker Blue Label", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$750" },
  { id: "b-w-2", name: "The Dalmore 15 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$550" },
  { id: "b-w-3", name: "The Macallan 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$380" },
  { id: "b-w-4", name: "Glenmorangie", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$300" },
  { id: "b-w-5", name: "Glenfiddich 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$300" },
  { id: "b-w-6", name: "Glenlivet Founder's Reserve", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$280" },
  { id: "b-w-7", name: "Suntory Toki", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$290" },
  { id: "b-w-8", name: "Chivas Regal 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$280" },
  { id: "b-w-9", name: "Johnnie Walker Black Label", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$280" },
  { id: "b-w-10", name: "Jameson", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$250" },
  { id: "b-w-11", name: "Crown Royal", category: "drinks", subCategory: "Bottle Service", groupHeader: "WHISKEY", price: "$240" },

  // --- VODKA ---
  { id: "b-v-1", name: "Crystal Head", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$260" },
  { id: "b-v-2", name: "Grey Goose", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$280" },
  { id: "b-v-3", name: "Ciroc", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$260", note: "Choose: Original / Peach / Pineapple / Watermelon" },
  { id: "b-v-4", name: "Belvedere", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$260" },
  { id: "b-v-5", name: "Kástra Elión", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$300" },
  { id: "b-v-6", name: "Absolute", category: "drinks", subCategory: "Bottle Service", groupHeader: "VODKA", price: "$240" },

  // --- COGNAC ---
  { id: "b-c-1", name: "Hennessy XO", category: "drinks", subCategory: "Bottle Service", groupHeader: "COGNAC", price: "$750" },
  { id: "b-c-2", name: "D'Ussé VSOP", category: "drinks", subCategory: "Bottle Service", groupHeader: "COGNAC", price: "$16.99 / $380" },
  { id: "b-c-3", name: "Courvoisier VSOP", category: "drinks", subCategory: "Bottle Service", groupHeader: "COGNAC", price: "$380" },
  { id: "b-c-4", name: "Hennessy VS", category: "drinks", subCategory: "Bottle Service", groupHeader: "COGNAC", price: "$290" },

  // --- TEQUILA ---
  { id: "b-t-1", name: "Don Julio 1942 Añejo", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$750" },
  { id: "b-t-2", name: "Clase Azul Reposado", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$750" },
  { id: "b-t-3", name: "Don Julio Añejo", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$340" },
  { id: "b-t-4", name: "Don Julio Blanco", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$340" },
  { id: "b-t-5", name: "Casamigos", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$310", note: "Choose: Silver / Reposado" },
  { id: "b-t-6", name: "Patron Silver", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$300" },
  { id: "b-t-7", name: "818", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$315", note: "Choose: Silver / Reposado" },
  { id: "b-t-8", name: "1800", category: "drinks", subCategory: "Bottle Service", groupHeader: "TEQUILA", price: "$240", note: "Choose: Silver / Reposado" },

  // --- RUM ---
  { id: "b-r-1", name: "Flor de Caña Centenario 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "RUM", price: "$260" },
  { id: "b-r-2", name: "El Dorado 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "RUM", price: "$240" },
  { id: "b-r-3", name: "Appleton Estate 12 Year", category: "drinks", subCategory: "Bottle Service", groupHeader: "RUM", price: "$240" },
  { id: "b-r-4", name: "Wray & Nephew", category: "drinks", subCategory: "Bottle Service", groupHeader: "RUM", price: "$240" },

  // --- GIN ---
  { id: "b-g-1", name: "Hendrick's", category: "drinks", subCategory: "Bottle Service", groupHeader: "GIN", price: "$270" },
  { id: "b-g-2", name: "Bombay Sapphire", category: "drinks", subCategory: "Bottle Service", groupHeader: "GIN", price: "$260" },
  { id: "b-g-3", name: "Beefeater", category: "drinks", subCategory: "Bottle Service", groupHeader: "GIN", price: "$240" },

  // --- CHAMPAGNE ---
  { id: "b-ch-1", name: "Armand de Brignac Ace of Spades Brut Gold", category: "drinks", subCategory: "Bottle Service", groupHeader: "CHAMPAGNE", price: "$900" },
  { id: "b-ch-2", name: "Dom Pérignon Brut Vintage", category: "drinks", subCategory: "Bottle Service", groupHeader: "CHAMPAGNE", price: "$750" },
  { id: "b-ch-3", name: "Veuve Clicquot Brut", category: "drinks", subCategory: "Bottle Service", groupHeader: "CHAMPAGNE", price: "$260" },
  { id: "b-ch-4", name: "Moët & Chandon Brut", category: "drinks", subCategory: "Bottle Service", groupHeader: "CHAMPAGNE", price: "$260" },

  // =========================================================================
  // DRINKS: SIGNATURE COCKTAILS
  // =========================================================================
  {
    id: "sc-1",
    name: "Bloody Sky",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$17",
    description: "Absolut Vodka, Aperitivo, Blood Orange, Passion Fruit, Blood Peach",
  },
  {
    id: "sc-2",
    name: "Mean Old Fashioned",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$18",
    description: "Masala & Ancho Spice Wiser's Whisky, Passion Fruit, Cacao Bitters",
  },
  {
    id: "sc-3",
    name: "Tropical Mojito",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$17",
    description: "Captain Morgan White Rum, Mango Syrup, Pineapple Juice, Mint",
  },
  {
    id: "sc-4",
    name: "Between The Sheets With Hennessy",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$21",
    description: "Hennessy, Green Pepper Infused Galliano, Passion Fruit, Pineapple, Lemon Juice & Chocolate Bitters",
  },
  {
    id: "sc-5",
    name: "The Pink Cloud",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$17",
    description: "Baileys, Mango Rum, Grenadine, Pineapple",
  },
  {
    id: "sc-6",
    name: "Blue Lagoon",
    category: "drinks",
    subCategory: "Signature Cocktails",
    price: "$17",
    description: "Tequila, Lime Juice, Pineapple Juice, Sugar (optional), Blue Curacao, Sprite or Soda",
  },

  // =========================================================================
  // DRINKS: CLASSIC COCKTAILS
  // =========================================================================
  {
    id: "cc-1",
    name: "Mojito",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$16",
    description: "Vodka, Club Soda, Lime, Mint",
  },
  {
    id: "cc-2",
    name: "Pretty in Pink",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Gin, Campari, Lemon Juice, Strawberry Puree, Dragonfruit Syrup, Egg White",
  },
  {
    id: "cc-3",
    name: "Lychee Martini",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Vodka, Elderflower Liqueur, Lime Juice, Lychee Juice",
  },
  {
    id: "cc-4",
    name: "Lemon Drop Martini",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Vodka, Cointreau, Lemon Juice, Simple Syrup",
  },
  {
    id: "cc-5",
    name: "Expresso Martini",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Vodka, Kahlua (Boliva), Expresso, Simple Syrup",
  },
  {
    id: "cc-6",
    name: "Old Fashioned",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Bourbon Whiskey (Crown Royal), Angostura Bitters, Orange Bitters, Simple Syrup",
  },
  {
    id: "cc-7",
    name: "Daiquiri",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Rum (Captain Morgan), Lime Juice, Simple Syrup",
  },
  {
    id: "cc-8",
    name: "Margarita",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Tequila, Cointreau or Triple Sec, Simple Syrup, Lime Juice",
    note: "Choose: Passion Fruit / Mango / Strawberry",
  },
  {
    id: "cc-9",
    name: "Cosmopolitan",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Vodka, Cointreau, Lime Juice, Cranberry Juice",
  },
  {
    id: "cc-10",
    name: "Spicy Margarita",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Tequila, Cointreau, Simple Syrup, Lime Juice, Mango Puree, Tabasco",
  },
  {
    id: "cc-11",
    name: "Blue Coloda",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$17",
    description: "Blue Curacao, Pineapple, Simple Syrup, Lime Juice, Coconut Milk",
  },
  {
    id: "cc-12",
    name: "Negroni",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$16",
    description: "Gin, Vermouth, Campari",
  },
  {
    id: "cc-13",
    name: "Martini",
    category: "drinks",
    subCategory: "Classic Cocktails",
    price: "$16",
    description: "Beefeater Gin or Absolut Vodka, Dry Vermouth, Olive",
  },

  // =========================================================================
  // DRINKS: BEERS
  // =========================================================================
  { id: "beer-b-1", name: "Molson Canadian", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-2", name: "Coors Light, Canada", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-3", name: "Heineken, Germany", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-4", name: "Stella Artois, Belgium", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-5", name: "Modelo Especial, Mexico", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-6", name: "Budweiser, USA", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },
  { id: "beer-b-7", name: "Corona, Mexico", category: "drinks", subCategory: "Beers", groupHeader: "BOTTLES", price: "$11" },

  { id: "beer-c-1", name: "White Claw Hard Seltzers", category: "drinks", subCategory: "Beers", groupHeader: "CANS", price: "$12", note: "Choose: Natural Lime / Mango / Watermelon" },
  { id: "beer-c-2", name: "Guiness Draught, Ireland", category: "drinks", subCategory: "Beers", groupHeader: "CANS", price: "$12" },

  // =========================================================================
  // DRINKS: WINES
  // =========================================================================
  // --- WHITE WINE (Glass / Bottle) ---
  { id: "w-w-1", name: "Seasons Pinot Grigio, Ontario", category: "drinks", subCategory: "Wines", groupHeader: "WHITE WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-w-2", name: "Brancott Estate Sauvignon Blanc, Auckland", category: "drinks", subCategory: "Wines", groupHeader: "WHITE WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-w-3", name: "Toasted Head Chardonnay, California", category: "drinks", subCategory: "Wines", groupHeader: "WHITE WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-w-4", name: "Batasiolo BOSC D'la Rei Moscato, Italy", category: "drinks", subCategory: "Wines", groupHeader: "WHITE WINE (Glass / Bottle)", price: "$13.99 / $90" },

  // --- ROSÉ WINE ---
  { id: "w-r-1", name: "Kim Crawford Rosé, New Zealand", category: "drinks", subCategory: "Wines", groupHeader: "ROSÉ WINE (Glass / Bottle)", price: "$13.99 / $80" },

  // --- RED WINE ---
  { id: "w-rd-1", name: "Commisso Rosso, Niagra", category: "drinks", subCategory: "Wines", groupHeader: "RED WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-rd-2", name: "Woodbridge, California", category: "drinks", subCategory: "Wines", groupHeader: "RED WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-rd-3", name: "Robert Mondavi Private Selection Cabernet Sauvignon, California", category: "drinks", subCategory: "Wines", groupHeader: "RED WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-rd-4", name: "Yellow Tail Shiraz, Australia", category: "drinks", subCategory: "Wines", groupHeader: "RED WINE (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-rd-5", name: "Seasons Cabernet Merlot, Ontario", category: "drinks", subCategory: "Wines", groupHeader: "RED WINE (Glass / Bottle)", price: "$13.99 / $80" },

  // --- PROSECCO ---
  { id: "w-p-1", name: "Bottega Vino Dei Poet, Italy", category: "drinks", subCategory: "Wines", groupHeader: "PROSECCO (Glass / Bottle)", price: "$80" },
  { id: "w-p-2", name: "Prosecco DOC Ruffino Prosecco, Italy", category: "drinks", subCategory: "Wines", groupHeader: "PROSECCO (Glass / Bottle)", price: "$13.99 / $80" },
  { id: "w-p-3", name: "Bottega Brut Rose, Italy", category: "drinks", subCategory: "Wines", groupHeader: "PROSECCO (Glass / Bottle)", price: "$13.99 / $80" },

  // =========================================================================
  // DRINKS: MOCKTAILS
  // =========================================================================
  {
    id: "m-1",
    name: "Virgin Bloody Sky",
    category: "drinks",
    subCategory: "Mocktails",
    price: "$13",
    description: "Blood Orange, Passion Fruit, Blood Peach, Soda",
  },
  {
    id: "m-2",
    name: "Virgin Blue Lagoon",
    category: "drinks",
    subCategory: "Mocktails",
    price: "$13",
    description: "Bergamot, Blue Orange Blossoms, Sprite",
  },
  {
    id: "m-3",
    name: "Virgin Mojito",
    category: "drinks",
    subCategory: "Mocktails",
    price: "$13",
    description: "Club Soda, Lime, Mint",
  },
  {
    id: "m-4",
    name: "Virgin Tropical Mojito",
    category: "drinks",
    subCategory: "Mocktails",
    price: "$13",
    description: "Mango Syrup, Pineapple Juice, Mint",
  },

  // =========================================================================
  // FOOD: SHAREABLES
  // =========================================================================
  {
    id: "f-s-1",
    name: "Calamari - Lemon Garlic",
    category: "food",
    subCategory: "Shareables",
    price: "$23",
    description: "Calamari on satay sticks served with lemon tahini & charred Asian chilli sauce",
  },
  {
    id: "f-s-2",
    name: "Tacos",
    category: "food",
    subCategory: "Shareables",
    price: "$21",
    note: "Add Chicken / Beef for $6 and Shrimp for $8",
  },
  {
    id: "f-s-3",
    name: "Nachos",
    category: "food",
    subCategory: "Shareables",
    price: "$23.50",
    description: "Crispy corn chips, green onions, Pico de Gallo, medley of beans, Monterey jack cheese and fresh jalapenos, served with a side of sour cream, homemade salsa & cheese sauce",
    note: "Add: Add Chicken / Beef for $6 and Shrimp for $8",
    isVegetarian: true,
  },
  {
    id: "f-s-4",
    name: "Wings",
    category: "food",
    subCategory: "Shareables",
    price: "$24",
    description: "1 lb of marinated & slow roasted & flash fried wings tossed in choice of Fume's signature sauce",
    note: "Choose: Honey Garlic / BBQ / Honey Hot / Habanero Peach / Sweet Chilli Lime / Plain",
  },

  // =========================================================================
  // FOOD: FEATURED
  // =========================================================================
  {
    id: "f-feat-1",
    name: "Chicken Sandwich",
    category: "food",
    subCategory: "Featured",
    price: "$24",
    description: "Southern spiced fried chicken sandwich, served with sweet & creamy coleslaw, pickles sandwiched in brioche buns",
    note: "Add: Fries for $4",
  },

  // =========================================================================
  // FOOD: MAKE YOUR OWN
  // =========================================================================
  {
    id: "f-myo-1",
    name: "Penne Arrabiata",
    category: "food",
    subCategory: "Make Your Own",
    price: "$18.50",
    description: "Make it spicy? Inform your server.",
    note: "Add: Add Chicken / Spiced Beef for $6 and Shrimp for $8",
  },
  {
    id: "f-myo-2",
    name: "Fettuccine Alfredo",
    category: "food",
    subCategory: "Make Your Own",
    price: "$18.50",
    description: "Make it spicy? Inform your server.",
    note: "Add: Add Chicken / Beef for $6 and Shrimp for $8",
  },

  // =========================================================================
  // FOOD: PLATTERS
  // =========================================================================
  {
    id: "f-plat-1",
    name: "Grilled Chicken, Creamy Slaw, Veggie Rice",
    category: "food",
    subCategory: "Platters",
    price: "$27",
  },

  // =========================================================================
  // FOOD: SHAKES & DESSERTS
  // =========================================================================
  {
    id: "f-des-1",
    name: "Red Velvet Cake",
    category: "food",
    subCategory: "Shakes & Desserts",
    price: "$13.50",
  },
  {
    id: "f-des-2",
    name: "Chocolate Cake",
    category: "food",
    subCategory: "Shakes & Desserts",
    price: "$13.50",
  },
  {
    id: "f-des-3",
    name: "Chocolate Mousse",
    category: "food",
    subCategory: "Shakes & Desserts",
    price: "$13.50",
  },

  // =========================================================================
  // FOOD: ADD ONS (Pair Add Ons with dishes. Not sold separately)
  // =========================================================================
  {
    id: "f-add-1",
    name: "Rice & Beans",
    category: "food",
    subCategory: "Add Ons",
    price: "$9",
  },
  {
    id: "f-add-2",
    name: "Fries",
    category: "food",
    subCategory: "Add Ons",
    price: "$9",
  },
  {
    id: "f-add-3",
    name: "Truffule Fries",
    category: "food",
    subCategory: "Add Ons",
    price: "$17",
    note: "Add: Chicken",
  },
  {
    id: "f-add-4",
    name: "Loaded Fries",
    category: "food",
    subCategory: "Add Ons",
    price: "$17",
    note: "Add: Chicken",
  },
  {
    id: "f-add-5",
    name: "Onion Rings",
    category: "food",
    subCategory: "Add Ons",
    price: "$12",
  },
  {
    id: "f-add-6",
    name: "Hot Sauce",
    category: "food",
    subCategory: "Add Ons",
    price: "$3",
  },
  {
    id: "f-add-7",
    name: "Salsa",
    category: "food",
    subCategory: "Add Ons",
    price: "$3",
  },
  {
    id: "f-add-8",
    name: "Coleslaw",
    category: "food",
    subCategory: "Add Ons",
    price: "$3",
  },
];

export const UnifiedMenu = ({ defaultTab }: { defaultTab?: "drinks" | "food" }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get("tab") as MainCategory) || defaultTab || "drinks";

  // Enforce only 'drinks' or 'food'
  const validCategory = initialCategory === "food" ? "food" : "drinks";
  const [activeCategory, setActiveCategory] = useState<MainCategory>(validCategory);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const { toast } = useToast();

  // Sync tab with URL search parameter
  useEffect(() => {
    const tabParam = searchParams.get("tab") as MainCategory;
    if (tabParam === "food" || tabParam === "drinks") {
      setActiveCategory(tabParam);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: MainCategory) => {
    setActiveCategory(cat);
    setSelectedSubCategory("all");
    setSearchParams({ tab: cat });
  };

  // Get unique subcategories for active main category
  const subCategories = useMemo(() => {
    const subs = Array.from(
      new Set(MENU_ITEMS.filter((item) => item.category === activeCategory).map((item) => item.subCategory))
    );
    return ["all", ...subs];
  }, [activeCategory]);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = item.category === activeCategory;
      const matchesSub = selectedSubCategory === "all" || item.subCategory === selectedSubCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.groupHeader?.toLowerCase().includes(q) ||
        item.note?.toLowerCase().includes(q);

      return matchesCategory && matchesSub && matchesSearch;
    });
  }, [activeCategory, selectedSubCategory, searchQuery]);

  const canonicalMenuUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/menu`
      : "https://fume-lounge.com/menu";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(
    canonicalMenuUrl
  )}&margin=15&color=eab308&bgcolor=0a0a0a`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(canonicalMenuUrl);
    setCopiedLink(true);
    toast({ title: "Link Copied!", description: "Table menu URL copied to clipboard." });
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <PublicTheme className="min-h-screen bg-neutral-950 text-foreground">
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          {/* =================================================================
              PAGE HEADER with Quick QR Code Generator Button
          ================================================================= */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md mb-4 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-primary">
                Table Service Menu
              </span>
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            </div>

            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent mb-4">
              Lounge Menus
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto font-light">
              Elevated mixology and handcrafted culinary plates. Browse or search all offerings below.
            </p>

            {/* QR Code Action Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setIsQrModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-400/40 bg-white/5 hover:bg-white/10 text-amber-300 hover:text-amber-200 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md transition-all shadow-[0_0_20px_rgba(234,179,8,0.15)] hover:shadow-[0_0_30px_rgba(234,179,8,0.3)] active:scale-95"
              >
                <QrCode className="w-4 h-4 text-primary" />
                <span>Show Table QR Code</span>
              </button>
            </div>
          </div>

          {/* =================================================================
              MASTER MENU CATEGORY TABS (Drinks | Food) - SHISHA HIDDEN
          ================================================================= */}
          <div className="sticky top-20 z-30 pt-2 pb-4 bg-neutral-950/90 backdrop-blur-xl border-b border-white/5 mb-8">
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto p-1.5 bg-neutral-900/90 rounded-2xl border border-white/10 shadow-2xl">
              <button
                onClick={() => handleCategoryChange("drinks")}
                className={`relative flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === "drinks"
                    ? "text-black shadow-lg"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {activeCategory === "drinks" && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <Wine className="w-4 h-4 relative z-10" />
                <span className="relative z-10 font-bold">Drinks</span>
              </button>

              <button
                onClick={() => handleCategoryChange("food")}
                className={`relative flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === "food"
                    ? "text-white shadow-lg"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {activeCategory === "food" && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-700 rounded-xl"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <UtensilsCrossed className="w-4 h-4 relative z-10" />
                <span className="relative z-10 font-bold">Food</span>
              </button>
            </div>

            {/* Instant Search Bar */}
            <div className="max-w-md mx-auto mt-4 relative">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeCategory}... (e.g. Hennessy, Tacos, Wings, Alfredo)`}
                className="w-full pl-11 pr-10 py-2.5 rounded-full bg-neutral-900 border border-white/10 text-neutral-200 text-xs sm:text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/50 transition-colors shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sub-Category Filter Pills with Edge-to-Edge Touch Swipe */}
            <div className="flex items-center gap-2 overflow-x-auto py-2.5 px-4 -mx-4 sm:mx-0 sm:px-1 no-scrollbar justify-start sm:justify-center touch-pan-x">
              {subCategories.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubCategory(sub)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border shrink-0 ${
                    selectedSubCategory === sub
                      ? "bg-amber-400/20 border-amber-400/60 text-amber-300 shadow-[0_0_15px_rgba(234,179,8,0.15)]"
                      : "bg-neutral-900/60 border-white/5 text-neutral-400 hover:border-white/20 hover:text-neutral-200"
                  }`}
                >
                  {sub === "all" ? "All Sections" : sub}
                </button>
              ))}
            </div>
          </div>

          {/* =================================================================
              COMPLIMENTARY PITCHERS BANNER (Shown for Drinks Bottle Service)
          ================================================================= */}
          {activeCategory === "drinks" && (selectedSubCategory === "all" || selectedSubCategory === "Bottle Service") && !searchQuery && (
            <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-center">
              <span className="text-xs uppercase font-mono tracking-widest text-primary font-bold block mb-1.5">
                ✦ BOTTLE SERVICE PERK ✦
              </span>
              <h4 className="font-playfair text-base sm:text-lg font-bold text-neutral-100 mb-1">
                CHOOSE TWO COMPLIMENTARY PITCHERS
              </h4>
              <p className="text-xs text-neutral-300 font-light">
                CocaCola • Diet Coke • Sprite • Ginger Ale • Orange Juice • Cranberry Juice • Pineapple Juice
              </p>
            </div>
          )}

          {/* =================================================================
              PAIR ADD ONS BANNER (Shown for Food Add Ons)
          ================================================================= */}
          {activeCategory === "food" && (selectedSubCategory === "all" || selectedSubCategory === "Add Ons") && !searchQuery && (
            <div className="mb-6 text-center text-xs text-neutral-400 italic">
              (Pair Add Ons with dishes. Not sold separately)
            </div>
          )}

          {/* =================================================================
              MENU ITEMS GRID
          ================================================================= */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${selectedSubCategory}-${searchQuery}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredItems.length === 0 ? (
                <div className="col-span-full py-16 text-center text-neutral-400">
                  <p className="text-lg font-playfair mb-2">No menu items found</p>
                  <p className="text-xs text-neutral-500">Try searching for a different item or clear your search query.</p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedSubCategory("all");
                    }}
                    className="mt-4 px-4 py-2 rounded-full border border-primary/30 text-primary text-xs hover:bg-primary/10 transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <SpotlightCard
                    key={item.id}
                    className="p-5 flex flex-col justify-between hover:border-amber-400/40 transition-all shadow-md group"
                    spotlightColor="rgba(234, 179, 8, 0.15)"
                  >
                    <div>
                      {/* Top Category / Group Tag */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-primary/70 line-clamp-1">
                          {item.groupHeader || item.subCategory}
                        </span>
                        {item.isVegetarian && (
                          <span className="text-xs text-emerald-400 font-bold flex items-center gap-1" title="Vegetarian">
                            ☘︎ <span className="text-[10px] uppercase tracking-wider font-mono">Veg</span>
                          </span>
                        )}
                      </div>

                      {/* Item Name & Price */}
                      <div className="flex items-start justify-between gap-2.5 mb-2">
                        <h3 className="font-playfair text-base sm:text-lg font-bold text-neutral-100 group-hover:text-amber-200 transition-colors leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm sm:text-base font-bold text-primary whitespace-nowrap font-mono pl-1">
                          {item.price}
                        </span>
                      </div>

                      {/* Description */}
                      {item.description && (
                        <p className="text-xs text-neutral-400 leading-relaxed font-light mb-3">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Footer Note / Options */}
                    {item.note && (
                      <div className="pt-2.5 mt-2 border-t border-white/5 text-[11px] text-amber-200/80 italic font-light">
                        {item.note}
                      </div>
                    )}
                  </SpotlightCard>
                ))
              )}
            </motion.div>
          </AnimatePresence>

          {/* =================================================================
              EXCLUSIVE OFFERS & SOCIAL LINKS
          ================================================================= */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-600/10 to-amber-500/10 border border-white/10 text-center">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-primary font-bold block mb-2">
              ✦ STAY CONNECTED ✦
            </span>
            <h4 className="font-playfair text-xl sm:text-2xl font-bold text-neutral-100 mb-3">
              EXCLUSIVE OFFERS
            </h4>
            <p className="text-xs text-neutral-400 max-w-md mx-auto mb-6 font-light">
              Follow our official channels for secret weekly drops, guest DJ announcements, and VIP lounge specials.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.instagram.com/fumelounge"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-neutral-900/80 hover:bg-neutral-800 text-xs font-semibold text-neutral-200 hover:text-primary transition-all shadow-sm"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
              </a>
              <a
                href="https://www.tiktok.com/@fume.lounge"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-neutral-900/80 hover:bg-neutral-800 text-xs font-semibold text-neutral-200 hover:text-primary transition-all shadow-sm"
              >
                <span>TikTok</span>
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
              </a>
              <a
                href="https://www.facebook.com/fumelounge/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-neutral-900/80 hover:bg-neutral-800 text-xs font-semibold text-neutral-200 hover:text-primary transition-all shadow-sm"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
              </a>
            </div>
          </div>

          {/* =================================================================
              TABLE SERVICE POLICIES / INFORMATION
          ================================================================= */}
          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-neutral-900/60 border border-white/10 backdrop-blur-md">
            <h4 className="font-playfair text-lg sm:text-xl font-bold text-center text-neutral-100 mb-4">
              Lounge & Table Service Guidelines
            </h4>
            <div className="grid sm:grid-cols-2 gap-3.5 text-xs text-neutral-400 max-w-3xl mx-auto font-light leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Dishes may contain allergens. If you have any dietary requirements, please speak to a member of staff. Vegetarian and vegan options are available.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>During peak service hours, guest cheques can only be split a maximum of 4 ways.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>We levy 18% Auto-Gratuity on party size of five or more.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>All bottles are subjected to 18% gratuity. Taxes extra.</span>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* =====================================================================
          QR CODE DIALOG MODAL (For Table Placements & Guest Mobile Scanning)
      ===================================================================== */}
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent className="w-[92vw] max-w-md max-h-[88vh] overflow-y-auto bg-neutral-950 border border-amber-500/30 text-foreground backdrop-blur-2xl p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle className="font-playfair text-xl sm:text-2xl text-center bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Fume Lounge Digital Menu QR
            </DialogTitle>
            <DialogDescription className="text-center text-neutral-400 text-xs">
              Place this QR code on lounge tables for instant phone scanning.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center justify-center py-4 sm:py-6">
            <div className="p-3 sm:p-4 rounded-2xl bg-black border-2 border-amber-400/50 shadow-[0_0_35px_rgba(234,179,8,0.25)] flex flex-col items-center">
              <img
                src={qrCodeUrl}
                alt="Fume Lounge Menu QR Code"
                className="w-44 h-44 sm:w-56 sm:h-56 rounded-lg object-contain"
              />
              <span className="mt-3 font-playfair text-[11px] sm:text-xs tracking-widest uppercase font-bold text-amber-300">
                ✦ SCAN FOR DIGITAL MENU ✦
              </span>
            </div>

            <p className="text-xs text-neutral-400 mt-4 text-center max-w-xs font-mono break-all">
              {canonicalMenuUrl}
            </p>

            <div className="flex gap-3 mt-6 w-full max-w-xs">
              <button
                onClick={handleCopyLink}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-white/10 bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold text-neutral-200 transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? "Copied" : "Copy Link"}</span>
              </button>

              <a
                href={qrCodeUrl}
                download="fume-lounge-menu-qr.png"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black text-xs font-bold tracking-wide shadow-lg shadow-amber-500/20 hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save QR</span>
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </PublicTheme>
  );
};

export default UnifiedMenu;
