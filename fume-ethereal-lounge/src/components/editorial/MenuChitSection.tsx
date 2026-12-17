import { useMemo, useState } from "react";
import miniFallbackImg from "@/assets/mini-fallback.jpg";
import {
  MENU_GROUPS,
  chitKey,
  fmtPrice,
  getFallbackImage,
  type MenuItem,
  type MenuTab,
} from "@/data/menuData";
import { ChitSlip } from "./ChitSlip";
import type { ChitItemMeta } from "./RotatingTableHero";

interface MenuChitSectionProps {
  activeTab: MenuTab;
  onChangeTab: (tab: MenuTab) => void;
  table: Record<string, number>;
  chitMeta: Record<string, ChitItemMeta>;
  guests: number;
  onAddToChit: (name: string, qty: number, variant?: string) => void;
  onSetQty: (key: string, qty: number) => void;
  onChangeGuests: (delta: number) => void;
  onClearChit: () => void;
  onOpenQr: () => void;
}

const BottleSilhouette = ({ isBeer }: { isBeer: boolean }) => (
  <div className="bottle-fallback" aria-hidden="true">
    {isBeer ? (
      <svg viewBox="0 0 48 72" fill="none" stroke="#eab308" strokeWidth="1.5">
        <rect x="14" y="18" width="20" height="44" rx="4" />
        <path d="M16 18 L18 12 H30 L32 18" />
        <line x1="14" y1="30" x2="34" y2="30" opacity=".45" />
        <line x1="14" y1="50" x2="34" y2="50" opacity=".45" />
      </svg>
    ) : (
      <svg viewBox="0 0 48 72" fill="none" stroke="#eab308" strokeWidth="1.5">
        <path d="M20 8 H28 V20 L34 30 V62 A4 4 0 0 1 30 66 H18 A4 4 0 0 1 14 62 V30 L20 20 Z" />
        <line x1="19" y1="13" x2="29" y2="13" opacity=".6" />
        <rect x="17" y="36" width="14" height="16" rx="2" opacity=".45" />
      </svg>
    )}
    <span>Fume Reserve</span>
  </div>
);

export const MenuChitSection = ({
  activeTab,
  onChangeTab,
  table,
  chitMeta,
  guests,
  onAddToChit,
  onSetQty,
  onChangeGuests,
  onClearChit,
  onOpenQr,
}: MenuChitSectionProps) => {
  const [curChip, setCurChip] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [failedBottleImgs, setFailedBottleImgs] = useState<Record<string, boolean>>({});
  const [failedRowImgs, setFailedRowImgs] = useState<Record<string, boolean>>({});

  const query = searchInput.slice(0, 60).trim().toLowerCase();

  const chips = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = ["All"];
    MENU_GROUPS.forEach((g) => {
      if (g.tab === activeTab && !seen.has(g.chip)) {
        seen.add(g.chip);
        out.push(g.chip);
      }
    });
    return out;
  }, [activeTab]);

  const handleTabClick = (tab: MenuTab) => {
    onChangeTab(tab);
    setCurChip("All");
  };

  const qtyOnChit = (it: MenuItem) => {
    if (it.dual) {
      return (
        (table[chitKey(it.name, it.dual[0])] || 0) +
        (table[chitKey(it.name, it.dual[1])] || 0)
      );
    }
    return table[it.name] || 0;
  };

  const visibleGroups = useMemo(() => {
    return MENU_GROUPS.filter((g) => {
      if (g.tab !== activeTab) return false;
      if (curChip !== "All" && g.chip !== curChip) return false;
      return true;
    })
      .map((g) => {
        const filteredItems: MenuItem[] = g.items
          .map((raw) => ({
            ...raw,
            tab: g.tab,
            group: g.chip,
            sub: g.heading,
            photo: g.chip === "Bottle Service" || g.chip === "Beers",
          }))
          .filter((it) => {
            if (!query) return true;
            return (
              it.name.toLowerCase().includes(query) ||
              (it.note || "").toLowerCase().includes(query) ||
              it.sub.toLowerCase().includes(query)
            );
          });
        return { ...g, filteredItems };
      })
      .filter((g) => g.filteredItems.length > 0);
  }, [activeTab, curChip, query]);

  const chitKeys = Object.keys(table);
  const miniPlateSize = Math.max(58, Math.min(128, 140 - chitKeys.length * 9));

  return (
    <section className="block menu-sec" id="menu" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Lounge Menus</p>
            <h2 style={{ marginTop: 18 }}>
              Note your <em>own chit</em>
            </h2>
          </div>
          <p className="lede">
            Elevated mixology and handcrafted culinary plates. Tap anything to note it on your chit
            — it stays on this page, just for you.
          </p>
        </div>

        <div className="tabs" role="tablist" aria-label="Menu sections">
          <button
            className={`tab${activeTab === "drinks" ? " on" : ""}`}
            type="button"
            data-tab="drinks"
            role="tab"
            aria-selected={activeTab === "drinks"}
            onClick={() => handleTabClick("drinks")}
          >
            Drinks
          </button>
          <button
            className={`tab${activeTab === "food" ? " on" : ""}`}
            type="button"
            data-tab="food"
            role="tab"
            aria-selected={activeTab === "food"}
            onClick={() => handleTabClick("food")}
          >
            Food
          </button>
        </div>

        <div id="menuTools">
          <div className="menu-tools">
            <div className={`search-box${query ? " has-q" : ""}`} id="searchBox">
              <input
                id="searchInput"
                type="search"
                maxLength={60}
                autoComplete="off"
                placeholder="Search the menu…"
                aria-label="Search the menu"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button
                className="search-clear"
                id="searchClear"
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchInput("")}
              >
                ✕
              </button>
            </div>
            <button className="btn btn-ghost qr-btn" id="qrBtn" type="button" onClick={onOpenQr}>
              Show Table QR Code
            </button>
          </div>
          <div className="chips" id="chips" aria-label="Menu categories">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip${c === curChip ? " on" : ""}`}
                onClick={() => setCurChip(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid" id="menuGrid">
          <aside className="side" aria-label="Your chit">
            <div className="mini-table" id="miniTable">
              <svg className="ring-text" viewBox="0 0 520 520" width="100%" height="100%" aria-hidden="true">
                <circle cx="260" cy="260" r="258" fill="none" stroke="rgba(234,179,8,0.5)" strokeWidth="2" />
                <circle cx="260" cy="260" r="238" fill="none" stroke="rgba(234,179,8,0.25)" strokeWidth="1" />
                <defs>
                  <path
                    id="miniRing"
                    d="M260,260 m-244,0 a244,244 0 1,1 488,0 a244,244 0 1,1 -488,0"
                    fill="none"
                  />
                </defs>
                <text>
                  <textPath href="#miniRing" textLength={2 * Math.PI * 244} lengthAdjust="spacing">
                    Your Chit · Fume · #FeelTheFume · Your Chit · Fume · #FeelTheFume ·
                  </textPath>
                </text>
              </svg>
              {chitKeys.length === 0 && (
                <div className="mini-empty" id="miniEmpty">
                  <p>Tap an item to note it on your chit</p>
                </div>
              )}
              <div id="miniPlates">
                {chitKeys.map((key, i) => {
                  const meta = chitMeta[key];
                  if (!meta) return null;
                  const ang = (i * 137.5 * Math.PI) / 180;
                  const rad =
                    chitKeys.length === 1 ? 0 : Math.min(30, 13 + chitKeys.length * 2.2);
                  const x = 50 + rad * Math.cos(ang);
                  const y = 50 + rad * Math.sin(ang);
                  const imgSrc =
                    meta.img && !failedRowImgs[meta.img] && !failedBottleImgs[meta.img]
                      ? `/assets/${meta.img}.jpg`
                      : meta.img
                        ? getFallbackImage(meta.img)
                        : miniFallbackImg;

                  return (
                    <div
                      key={key}
                      className="mini-plate"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        width: `${miniPlateSize}px`,
                        height: `${miniPlateSize}px`,
                      }}
                    >
                      <img
                        src={imgSrc}
                        alt={key}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = miniFallbackImg;
                        }}
                      />
                      {table[key] > 1 && <span className="qty-badge">×{table[key]}</span>}
                      <button
                        type="button"
                        className="minus"
                        aria-label={`Remove one ${meta.label}`}
                        onClick={() => onSetQty(key, (table[key] || 1) - 1)}
                      >
                        −
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            <div id="slipDesktop">
              <ChitSlip
                table={table}
                chitMeta={chitMeta}
                guests={guests}
                onSetQty={onSetQty}
                onChangeGuests={onChangeGuests}
                onClear={onClearChit}
              />
            </div>
          </aside>

          <div>
            <div id="menuList">
              {visibleGroups.map((g) => {
                const isPhoto = g.filteredItems[0].photo;
                return (
                  <div
                    key={g.heading}
                    className={`menu-group${activeTab === "food" ? " purple" : ""}`}
                  >
                    <h3>{g.heading}</h3>
                    {isPhoto ? (
                      <div className="bottle-grid">
                        {g.filteredItems.map((it) => {
                          const qty = qtyOnChit(it);
                          const cat = (it.sub.split("·")[1] || it.group).trim();
                          const imgKey = it.img || "";
                          const imgFailed = !!failedBottleImgs[imgKey];
                          const isBeer = it.group === "Beers";

                          const photoBlock = (
                            <span className="bottle-photo">
                              {!imgKey || imgFailed ? (
                                <BottleSilhouette isBeer={isBeer} />
                              ) : (
                                <img
                                  src={`/assets/${imgKey}.jpg`}
                                  alt={it.name}
                                  loading="lazy"
                                  width={720}
                                  height={960}
                                  onError={() => {
                                    setFailedBottleImgs((prev) => ({ ...prev, [imgKey]: true }));
                                  }}
                                />
                              )}
                              {qty > 0 && (
                                <span className="bottle-qty">
                                  <span aria-hidden="true">×{qty}</span>
                                  <span className="sr-only"> on your chit</span>
                                </span>
                              )}
                            </span>
                          );

                          const infoBody = (
                            <span className="bottle-info">
                              <span className="bottle-cat">{cat}</span>
                              <span className="bottle-name">{it.name}</span>
                              {it.note && <span className="bottle-note">{it.note}</span>}
                              {it.dual && Array.isArray(it.price) ? (
                                <span className="bottle-dual">
                                  {it.dual.map((v, idx) => {
                                    const variantPrice = (it.price as [number, number])[idx];
                                    return (
                                      <button
                                        key={v}
                                        type="button"
                                        className="dual-btn"
                                        aria-label={`Add ${it.name} ${v} to your chit, ${fmtPrice(variantPrice)}`}
                                        onClick={() => onAddToChit(it.name, 1, v)}
                                      >
                                        + {v} {fmtPrice(variantPrice)}
                                      </button>
                                    );
                                  })}
                                </span>
                              ) : (
                                <span className="bottle-foot">
                                  <span className="bottle-price">
                                    {fmtPrice(it.price as number)}
                                  </span>
                                  <span className="plus" aria-hidden="true">
                                    +
                                  </span>
                                </span>
                              )}
                            </span>
                          );

                          if (it.dual) {
                            return (
                              <div className="bottle-card" key={it.name}>
                                {photoBlock}
                                {infoBody}
                              </div>
                            );
                          }

                          return (
                            <button
                              key={it.name}
                              type="button"
                              className="bottle-card"
                              aria-label={`Add ${it.name} to your chit, ${fmtPrice(it.price as number)}`}
                              onClick={() => onAddToChit(it.name, 1)}
                            >
                              {photoBlock}
                              {infoBody}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      g.filteredItems.map((it) => {
                        const qty = qtyOnChit(it);
                        const imgKey = it.img || "";
                        const thumbSrc =
                          imgKey && !failedRowImgs[imgKey]
                            ? `/assets/${imgKey}.jpg`
                            : getFallbackImage(imgKey);

                        const infoBlock = (
                          <>
                            <span className="thumb-wrap">
                              {imgKey ? (
                                <img
                                  className="thumb"
                                  src={thumbSrc}
                                  alt=""
                                  loading="lazy"
                                  onError={() => {
                                    if (!failedRowImgs[imgKey]) {
                                      setFailedRowImgs((prev) => ({ ...prev, [imgKey]: true }));
                                    }
                                  }}
                                />
                              ) : (
                                <span className="mark" aria-hidden="true">
                                  ✦
                                </span>
                              )}
                              {qty > 0 && (
                                <span className="in-table">
                                  <span aria-hidden="true">×{qty}</span>
                                  <span className="sr-only"> on your chit</span>
                                </span>
                              )}
                            </span>
                            <span className="info">
                              <span className="name">{it.name}</span>
                              {it.note && <p className="desc">{it.note}</p>}
                            </span>
                          </>
                        );

                        if (it.dual && Array.isArray(it.price)) {
                          return (
                            <div className="row static" key={it.name}>
                              {infoBlock}
                              <span className="dual-btns">
                                {it.dual.map((v, idx) => {
                                  const variantPrice = (it.price as [number, number])[idx];
                                  return (
                                    <button
                                      key={v}
                                      type="button"
                                      className="dual-btn"
                                      aria-label={`Add ${it.name} ${v} to your chit, ${fmtPrice(variantPrice)}`}
                                      onClick={() => onAddToChit(it.name, 1, v)}
                                    >
                                      + {v} {fmtPrice(variantPrice)}
                                    </button>
                                  );
                                })}
                              </span>
                            </div>
                          );
                        }

                        return (
                          <button
                            key={it.name}
                            type="button"
                            className="row"
                            aria-label={`Add ${it.name} to your chit, ${fmtPrice(it.price as number)}`}
                            onClick={() => onAddToChit(it.name, 1)}
                          >
                            {infoBlock}
                            <span className="leader" aria-hidden="true" />
                            <span className="amt">{fmtPrice(it.price as number)}</span>
                            <span className="plus" aria-hidden="true">
                              +
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                );
              })}
            </div>

            {visibleGroups.length === 0 && (
              <div className="no-results" id="noResults">
                <h3>No menu items found</h3>
                <p>Nothing matches that search tonight.</p>
                <button
                  className="btn btn-ghost"
                  id="resetSearch"
                  type="button"
                  style={{ marginTop: 20 }}
                  onClick={() => {
                    setSearchInput("");
                    setCurChip("All");
                  }}
                >
                  Reset search
                </button>
              </div>
            )}

            <p className="guidelines">
              Please tell your server about any allergies — speak to staff before ordering. 13% tax
              applies. An 18% gratuity applies on groups of more than 5. Your chit is just a note
              for yourself on this page — nothing is sent anywhere.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
