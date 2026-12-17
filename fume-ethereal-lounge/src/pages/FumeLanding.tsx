import { useCallback, useEffect, useState } from "react";
import { ITEMS_BY_NAME, chitKey, type MenuTab } from "@/data/menuData";
import { HeaderBar } from "@/components/editorial/HeaderBar";
import {
  RotatingTableHero,
  type ChitItemMeta,
} from "@/components/editorial/RotatingTableHero";
import { LegendSection } from "@/components/editorial/LegendSection";
import { ExperiencesSection } from "@/components/editorial/ExperiencesSection";
import { MenuChitSection } from "@/components/editorial/MenuChitSection";
import { OffersSection } from "@/components/editorial/OffersSection";
import { GuestListSection } from "@/components/editorial/GuestListSection";
import { DoorPolicySection } from "@/components/editorial/DoorPolicySection";
import { EditorialFooter } from "@/components/editorial/EditorialFooter";
import { QrModal } from "@/components/editorial/QrModal";
import { MobileChitBar } from "@/components/editorial/MobileChitBar";

interface FumeLandingProps {
  initialSection?: "home" | "fume" | "menu" | "guest-list" | "door-policy";
  initialTab?: MenuTab;
}

export const FumeLanding = ({
  initialSection,
  initialTab = "drinks",
}: FumeLandingProps) => {
  const [activeTab, setActiveTab] = useState<MenuTab>(initialTab);
  const [table, setTable] = useState<Record<string, number>>({});
  const [chitMeta, setChitMeta] = useState<Record<string, ChitItemMeta>>({});
  const [guests, setGuests] = useState(2);
  const [qrOpen, setQrOpen] = useState(false);
  const [mobileBarOpen, setMobileBarOpen] = useState(false);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  // Sync initial route section & menu tab
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!initialSection || initialSection === "home") return;
    const t = window.setTimeout(() => {
      scrollToSection(initialSection);
    }, 60);
    return () => window.clearTimeout(t);
  }, [initialSection, scrollToSection]);

  const addToChit = useCallback((name: string, qty: number, variant?: string) => {
    const it = ITEMS_BY_NAME[name];
    if (!it) return;
    const vi = variant ? (it.dual ? it.dual.indexOf(variant) : -1) : -1;
    if (variant && vi < 0) return;

    const price = variant && Array.isArray(it.price) ? it.price[vi] : (it.price as number);
    if (!Number.isFinite(price)) return;

    const key = chitKey(name, variant);
    const n = Math.floor(Number(qty));
    const safeQty = !Number.isFinite(n) || n < 1 ? 1 : n;

    setChitMeta((prev) => ({
      ...prev,
      [key]: { label: key, price, img: it.img },
    }));
    setTable((prev) => ({
      ...prev,
      [key]: Math.min(99, (prev[key] || 0) + safeQty),
    }));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    const n = Math.floor(Number(qty));
    setTable((prev) => {
      if (!Number.isFinite(n) || n <= 0) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: Math.min(99, n) };
    });
  }, []);

  const changeGuests = useCallback((delta: number) => {
    setGuests((g) => Math.max(1, Math.min(50, g + delta)));
  }, []);

  const clearChit = useCallback(() => {
    setTable({});
  }, []);

  const handleGoToMenuTab = useCallback(
    (tab: MenuTab) => {
      setActiveTab(tab);
      scrollToSection("menu");
    },
    [scrollToSection]
  );

  const handleHeaderChitClick = useCallback(() => {
    if (window.innerWidth <= 820) {
      setMobileBarOpen(true);
      return;
    }
    scrollToSection("menu");
  }, [scrollToSection]);

  const chitCount = Object.values(table).reduce((sum, n) => sum + (n || 0), 0);

  return (
    <>
      <HeaderBar
        chitCount={chitCount}
        onScrollToSection={scrollToSection}
        onChitButtonClick={handleHeaderChitClick}
      />

      <main>
        <RotatingTableHero onAddToChit={addToChit} onScrollToSection={scrollToSection} />
        <LegendSection />
        <ExperiencesSection
          onGoToMenuTab={handleGoToMenuTab}
          onScrollToSection={scrollToSection}
        />
        <MenuChitSection
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          table={table}
          chitMeta={chitMeta}
          guests={guests}
          onAddToChit={addToChit}
          onSetQty={setQty}
          onChangeGuests={changeGuests}
          onClearChit={clearChit}
          onOpenQr={() => setQrOpen(true)}
        />
        <OffersSection />
        <GuestListSection />
        <DoorPolicySection onScrollToSection={scrollToSection} />
      </main>

      <EditorialFooter onScrollToSection={scrollToSection} />

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />

      <MobileChitBar
        open={mobileBarOpen}
        onToggle={() => setMobileBarOpen((o) => !o)}
        table={table}
        chitMeta={chitMeta}
        guests={guests}
        onSetQty={setQty}
        onChangeGuests={changeGuests}
        onClearChit={clearChit}
        onScrollToSection={scrollToSection}
      />
    </>
  );
};

export default FumeLanding;
