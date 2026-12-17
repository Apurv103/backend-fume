import { fmtCents, priceCents } from "@/data/menuData";
import type { ChitItemMeta } from "./RotatingTableHero";

interface ChitSlipProps {
  table: Record<string, number>;
  chitMeta: Record<string, ChitItemMeta>;
  guests: number;
  onSetQty: (key: string, qty: number) => void;
  onChangeGuests: (delta: number) => void;
  onClear: () => void;
}

export const ChitSlip = ({
  table,
  chitMeta,
  guests,
  onSetQty,
  onChangeGuests,
  onClear,
}: ChitSlipProps) => {
  const keys = Object.keys(table);
  const itemCount = keys.reduce((sum, k) => sum + (table[k] || 0), 0);

  let sub = 0;
  keys.forEach((k) => {
    const m = chitMeta[k];
    if (m && Number.isFinite(m.price) && Number.isFinite(table[k])) {
      sub += table[k] * priceCents(m.price);
    }
  });
  const tax = Math.round(sub * 0.13);
  const grat = guests > 5 ? Math.round(sub * 0.18) : 0;
  const total = sub + tax + grat;

  return (
    <div className="slip">
      <div className="slip-head">
        <b>Your Chit</b>
        <span>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>
      <div className="slip-lines">
        {keys.length ? (
          keys.map((key) => {
            const m = chitMeta[key];
            if (!m) return null;
            return (
              <div className="slip-line" key={key}>
                <span className="nm">{m.label}</span>
                <span className="qtyctl">
                  <button
                    type="button"
                    aria-label={`One less ${m.label}`}
                    onClick={() => onSetQty(key, (table[key] || 1) - 1)}
                  >
                    −
                  </button>
                  <b>{table[key]}</b>
                  <button
                    type="button"
                    aria-label={`One more ${m.label}`}
                    onClick={() => onSetQty(key, (table[key] || 0) + 1)}
                  >
                    +
                  </button>
                </span>
                <span className="dots-leader" />
                <span className="amt">{fmtCents(priceCents(m.price) * table[key])}</span>
                <button
                  type="button"
                  className="rm"
                  aria-label={`Remove ${m.label} from chit`}
                  onClick={() => onSetQty(key, 0)}
                >
                  ✕
                </button>
              </div>
            );
          })
        ) : (
          <p className="slip-empty">Nothing noted yet — tap anything on the menu.</p>
        )}
      </div>
      <div className="slip-calc">
        <span>Subtotal</span>
        <span className="amt">{fmtCents(sub)}</span>
      </div>
      <div className="slip-guests">
        <span>Guests</span>
        <span className="qtyctl">
          <button
            type="button"
            aria-label="One guest less"
            onClick={() => onChangeGuests(-1)}
          >
            −
          </button>
          <b>{guests}</b>
          <button
            type="button"
            aria-label="One guest more"
            onClick={() => onChangeGuests(1)}
          >
            +
          </button>
        </span>
      </div>
      <div className="slip-calc">
        <span>Tax (13%)</span>
        <span className="amt">{fmtCents(tax)}</span>
      </div>
      <div className="slip-calc">
        <span>Gratuity (18%){guests > 5 ? "" : " — groups over 5 only"}</span>
        <span className="amt">{fmtCents(grat)}</span>
      </div>
      <div className="slip-total">
        <span>Total</span>
        <b>{fmtCents(total)}</b>
      </div>
      {itemCount > 0 && (
        <button type="button" className="btn slip-clear" onClick={onClear}>
          Clear chit
        </button>
      )}
      <p className="slip-note">
        Just your chit — note it here for yourself. Nothing is sent anywhere.
      </p>
    </div>
  );
};
