import { useEffect, useState } from "react";
import { fmtCents, priceCents } from "@/data/menuData";
import { ChitSlip } from "./ChitSlip";
import type { ChitItemMeta } from "./RotatingTableHero";

interface MobileChitBarProps {
  open: boolean;
  onToggle: () => void;
  table: Record<string, number>;
  chitMeta: Record<string, ChitItemMeta>;
  guests: number;
  onSetQty: (key: string, qty: number) => void;
  onChangeGuests: (delta: number) => void;
  onClearChit: () => void;
  onScrollToSection: (id: string) => void;
}

export const MobileChitBar = ({
  open,
  onToggle,
  table,
  chitMeta,
  guests,
  onSetQty,
  onChangeGuests,
  onClearChit,
  onScrollToSection,
}: MobileChitBarProps) => {
  const [pulse, setPulse] = useState(false);

  const keys = Object.keys(table);
  const count = keys.reduce((s, k) => s + (table[k] || 0), 0);

  useEffect(() => {
    if (count === 0) return;
    setPulse(true);
    const t = window.setTimeout(() => setPulse(false), 320);
    return () => window.clearTimeout(t);
  }, [count]);

  let sub = 0;
  keys.forEach((k) => {
    const m = chitMeta[k];
    if (m && Number.isFinite(m.price) && Number.isFinite(table[k])) {
      sub += table[k] * priceCents(m.price);
    }
  });
  const total = sub + Math.round(sub * 0.13) + (guests > 5 ? Math.round(sub * 0.18) : 0);

  return (
    <div className={`mobile-bar${open ? " open" : ""}`} id="mobileBar">
      <div className="mb-slip" id="mbSlip">
        <ChitSlip
          table={table}
          chitMeta={chitMeta}
          guests={guests}
          onSetQty={onSetQty}
          onChangeGuests={onChangeGuests}
          onClear={onClearChit}
        />
      </div>
      <div className="mb-row">
        <button
          className="mb-table"
          id="mbToggle"
          type="button"
          aria-expanded={open}
          onClick={onToggle}
        >
          <span className={`table-count${pulse ? " pulse" : ""}`} id="mbCount">
            {count}
          </span>
          <span>
            <b>
              Your Chit · <span id="mbTotal">{fmtCents(total)}</span>
            </b>
            <span id="mbHint">{count ? "Tap to view your chit" : "View your chit"}</span>
          </span>
        </button>
        <a
          className="mb-link"
          href="#menu"
          onClick={(e) => {
            e.preventDefault();
            onScrollToSection("menu");
          }}
        >
          Menu
        </a>
        <a
          className="mb-link gold"
          href="#guest-list"
          onClick={(e) => {
            e.preventDefault();
            onScrollToSection("guest-list");
          }}
        >
          Reserve
        </a>
        <a className="mb-link" href="tel:+14372653863" aria-label="Call Fume">
          Call
        </a>
      </div>
    </div>
  );
};
