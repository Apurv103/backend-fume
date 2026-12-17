import { useCallback, useEffect, useRef, useState } from "react";
import {
  HERO_ITEMS,
  ITEMS_BY_NAME,
  getFallbackImage,
  type HeroItem,
} from "@/data/menuData";

export interface ChitItemMeta {
  label: string;
  price: number;
  img?: string;
}

interface RotatingTableHeroProps {
  onAddToChit: (name: string, qty: number, variant?: string) => void;
  onScrollToSection: (id: string) => void;
}

interface PlateLayout {
  x: number;
  y: number;
  size: number;
  scale: number;
  opacity: number;
  zIndex: number;
  blur: boolean;
  featured: boolean;
  pointerNone: boolean;
}

const MARQUEE_WORDS = [
  "mixology",
  "slow smoke",
  "bottle service",
  "late kitchen",
  "#FeelTheFume",
  "after hours",
  "VIP booths",
  "smoke & gold",
];

function renderStyledName(h: HeroItem) {
  const idx = h.name.lastIndexOf(h.accent);
  if (idx < 0) return h.name;
  return (
    <>
      {h.name.slice(0, idx)}
      <em>{h.name.slice(idx)}</em>
    </>
  );
}

export const RotatingTableHero = ({
  onAddToChit,
  onScrollToSection,
}: RotatingTableHeroProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const [rot, setRot] = useState(0);
  const [active, setActive] = useState(0);
  const [displayedActive, setDisplayedActive] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const [detail, setDetail] = useState(false);
  const [detailQty, setDetailQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [stageDims, setStageDims] = useState({
    w: 1200,
    h: 800,
    mobile: false,
    compact: false,
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const lastInteractRef = useRef(0);
  const heroVisibleRef = useRef(true);
  const dragStateRef = useRef({
    dragging: false,
    moved: 0,
    downX: 0,
    downY: 0,
    startAng: 0,
    startRot: 0,
    rot: 0,
    active: 0,
  });

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const updateDims = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const iw = window.innerWidth;
    setStageDims({
      w: el.clientWidth,
      h: el.clientHeight,
      mobile: iw <= 820,
      // In-between: too narrow for desktop hero math, too wide for phone layout
      compact: iw > 820 && iw <= 1100,
    });
  }, []);

  useEffect(() => {
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, [updateDims]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        heroVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Fade-swap rail text when active index changes
  useEffect(() => {
    if (active === displayedActive) return;
    if (reducedMotion) {
      setDisplayedActive(active);
      return;
    }
    setIsSwapping(true);
    const t = window.setTimeout(() => {
      setDisplayedActive(active);
      setIsSwapping(false);
    }, 280);
    return () => window.clearTimeout(t);
  }, [active, displayedActive, reducedMotion]);

  const goTo = useCallback((i: number) => {
    setActive((prevActive) => {
      const delta = (((i - prevActive) % 8) + 8) % 8;
      const shortest = delta > 4 ? delta - 8 : delta;
      const nextActive = ((i % 8) + 8) % 8;
      setRot((prevRot) => {
        const nextRot = prevRot - shortest * 45;
        dragStateRef.current.rot = nextRot;
        return nextRot;
      });
      dragStateRef.current.active = nextActive;
      return nextActive;
    });
  }, []);

  const openDetail = useCallback(() => {
    setDetail(true);
    setDetailQty(1);
    setAddedFeedback(false);
  }, []);

  const closeDetail = useCallback(() => {
    setDetail(false);
  }, []);

  const step = useCallback(
    (d: number) => {
      lastInteractRef.current = Date.now();
      if (detail) setDetail(false);
      goTo(active + d);
    },
    [active, detail, goTo]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (!heroVisibleRef.current) return;
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Escape" && detail) closeDetail();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [step, detail, closeDetail]);

  // Auto-advance every 3s after 9s idle
  useEffect(() => {
    const id = window.setInterval(() => {
      if (
        reducedMotion ||
        detail ||
        dragStateRef.current.dragging ||
        !heroVisibleRef.current ||
        document.hidden
      ) {
        return;
      }
      if (Date.now() - lastInteractRef.current < 9000) return;
      goTo(dragStateRef.current.active + 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [detail, goTo, reducedMotion]);

  // Compute disc & plate positions
  const { w, h, mobile, compact } = stageDims;
  const featuredAngle = mobile ? 270 : 180;
  const R = mobile
    ? w * 0.98
    : compact
      ? Math.min(w * 0.33, h * 0.52)
      : Math.min(w * 0.47, h * 0.92);
  const cx = mobile ? w * 0.5 : compact ? w * 0.7 : w * 0.815;
  const cy = mobile ? h * 0.8 : compact ? h * 0.56 : h * 0.58;
  const plateBase = mobile
    ? w * 0.7
    : compact
      ? Math.max(132, Math.min(w * 0.145, 188))
      : Math.max(210, Math.min(w * 0.225, 330));
  const orbit = R * (mobile ? 0.66 : compact ? 0.67 : 0.69);

  const pointerAngle = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return (Math.atan2(clientY - rect.top - cy, clientX - rect.left - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (detail) return;
    dragStateRef.current.dragging = true;
    dragStateRef.current.moved = 0;
    dragStateRef.current.downX = e.clientX;
    dragStateRef.current.downY = e.clientY;
    dragStateRef.current.startAng = pointerAngle(e.clientX, e.clientY);
    dragStateRef.current.startRot = rot;
    lastInteractRef.current = Date.now();
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.dragging) return;
    const m = Math.hypot(
      e.clientX - dragStateRef.current.downX,
      e.clientY - dragStateRef.current.downY
    );
    dragStateRef.current.moved = Math.max(dragStateRef.current.moved, m);
    if (dragStateRef.current.moved < 4) return;
    let d = pointerAngle(e.clientX, e.clientY) - dragStateRef.current.startAng;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    const nextRot = dragStateRef.current.startRot + d;
    dragStateRef.current.rot = nextRot;
    setRot(nextRot);
    const idx = Math.round(-nextRot / 45);
    const na = ((idx % 8) + 8) % 8;
    if (na !== dragStateRef.current.active) {
      dragStateRef.current.active = na;
      setActive(na);
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.dragging) return;
    dragStateRef.current.dragging = false;
    setDragging(false);
    lastInteractRef.current = Date.now();
    const snappedRot = Math.round(dragStateRef.current.rot / 45) * 45;
    const snappedActive = ((Math.round(-snappedRot / 45) % 8) + 8) % 8;
    dragStateRef.current.rot = snappedRot;
    dragStateRef.current.active = snappedActive;
    setRot(snappedRot);
    setActive(snappedActive);
    window.setTimeout(() => {
      dragStateRef.current.moved = 0;
    }, 60);
  };

  const plateLayouts: PlateLayout[] = HERO_ITEMS.map((_, i) => {
    const ang = ((featuredAngle + i * 45 + rot) * Math.PI) / 180;
    const x = cx + orbit * Math.cos(ang);
    const y = cy + orbit * Math.sin(ang);
    const diff = (((i * 45 + rot) % 360) + 540) % 360 - 180;
    const ad = Math.abs(diff);
    let s = 1 - (Math.min(ad, 180) / 180) * 0.48;
    let op = ad > 150 ? 0.25 : 1 - (Math.min(ad, 180) / 180) * 0.35;
    if (detail) {
      s = i === active ? 1.16 : s * 0.8;
      op = i === active ? 1 : 0.1;
    }
    return {
      x,
      y,
      size: plateBase,
      scale: s,
      opacity: op,
      zIndex: 20 - Math.round(ad / 10) + (i === active ? 5 : 0),
      blur: detail && i !== active,
      featured: i === active,
      pointerNone: ad > 100,
    };
  });

  const shownHero = HERO_ITEMS[displayedActive];
  const shownPrice = ITEMS_BY_NAME[shownHero.name]?.price;
  const shownPriceNum = Array.isArray(shownPrice) ? shownPrice[0] : (shownPrice ?? 0);
  const shownPriceLabel = shownPriceNum % 1 ? shownPriceNum.toFixed(2) : String(shownPriceNum);

  const detailHero = HERO_ITEMS[active];
  const detailPrice = ITEMS_BY_NAME[detailHero.name]?.price;
  const detailPriceNum = Array.isArray(detailPrice) ? detailPrice[0] : (detailPrice ?? 0);
  const detailPriceLabel = detailPriceNum % 1 ? detailPriceNum.toFixed(2) : String(detailPriceNum);

  const handleAddClick = () => {
    onAddToChit(detailHero.name, detailQty);
    setAddedFeedback(true);
    lastInteractRef.current = Date.now();
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <>
      <section
        className={`hero${detail ? " detail" : ""}`}
        id="home"
        ref={heroRef}
        aria-label="Fume signature table"
      >
        <div
          className={`stage${dragging ? " dragging" : ""}`}
          id="stage"
          ref={stageRef}
          aria-label="Rotating table of signature items. Drag to turn, or use the arrows."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className="table-disc"
            id="disc"
            aria-hidden="true"
            style={{
              width: `${R * 2}px`,
              height: `${R * 2}px`,
              left: `${cx}px`,
              top: `${cy}px`,
            }}
          >
            <svg className="ring-text" viewBox="0 0 520 520" width="100%" height="100%" aria-hidden="true">
              <circle cx="260" cy="260" r="258" fill="none" stroke="rgba(234,179,8,0.55)" strokeWidth="2" />
              <circle cx="260" cy="260" r="238" fill="none" stroke="rgba(234,179,8,0.28)" strokeWidth="1" />
              <defs>
                <path
                  id="ringPath"
                  d="M260,260 m-244,0 a244,244 0 1,1 488,0 a244,244 0 1,1 -488,0"
                  fill="none"
                />
              </defs>
              <text>
                <textPath href="#ringPath">
                  Fume Bar &amp; Lounge · Where Elements Collide · #FeelTheFume · Fume Bar &amp;
                  Lounge · Where Elements Collide ·
                </textPath>
              </text>
            </svg>
          </div>

          {HERO_ITEMS.map((h, i) => {
            const p = plateLayouts[i];
            const itemPrice = ITEMS_BY_NAME[h.name]?.price;
            const numPrice = Array.isArray(itemPrice) ? itemPrice[0] : (itemPrice ?? 0);
            const imgSrc = failedImages[h.img]
              ? getFallbackImage(h.img)
              : `/assets/${h.img}.jpg`;

            return (
              <button
                key={h.name}
                type="button"
                className={`plate${p.featured ? " featured" : ""}`}
                aria-label={`${h.name} — $${numPrice % 1 ? numPrice.toFixed(2) : numPrice}`}
                tabIndex={p.featured ? 0 : -1}
                aria-hidden={p.featured ? "false" : "true"}
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  transform: `translate(${p.x - p.size / 2}px, ${p.y - p.size / 2}px) scale(${p.scale.toFixed(3)})`,
                  opacity: Number(p.opacity.toFixed(2)),
                  zIndex: p.zIndex,
                  filter: p.blur ? "blur(3px) saturate(.6)" : "none",
                  pointerEvents: p.pointerNone ? "none" : "auto",
                  transition:
                    dragging || reducedMotion
                      ? "none"
                      : "transform .95s cubic-bezier(.22,.8,.24,1), opacity .6s ease, filter .6s ease",
                }}
                onClick={() => {
                  if (dragStateRef.current.moved > 8) return;
                  lastInteractRef.current = Date.now();
                  if (i === active && !detail) openDetail();
                  else if (!detail) goTo(i);
                }}
              >
                <img
                  src={imgSrc}
                  alt={h.name}
                  onError={() => {
                    if (!failedImages[h.img]) {
                      setFailedImages((prev) => ({ ...prev, [h.img]: true }));
                    }
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="hero-copy">
          <div className="rail">
            <p className="brand-line">#FeelTheFume · Where Elements Collide</p>

            <div className="browse-panel">
              <div className={`fade-swap${isSwapping ? " out" : ""}`} id="railSwap">
                <p className="counter">
                  <b id="counterNow">{`0${displayedActive + 1}`.slice(-2)}</b>
                  <span>/ 08</span>
                  <span className="rule" />
                  <span className="cat" id="heroCat">
                    {shownHero.cat}
                  </span>
                </p>
                <h1 id="heroName">{renderStyledName(shownHero)}</h1>
                <p className="desc" id="heroDesc">
                  {shownHero.desc}
                </p>
                <div className="price-row">
                  <span className="price">
                    <sup>$</sup>
                    <span id="heroPrice">{shownPriceLabel}</span>
                  </span>
                  <button
                    className="btn btn-gold"
                    id="viewBtn"
                    type="button"
                    onClick={() => {
                      lastInteractRef.current = Date.now();
                      openDetail();
                    }}
                  >
                    {shownHero.cat === "Signature Cocktail" ? "View the pour " : "View the dish "}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="arrows">
                <button
                  className="arrow-btn"
                  id="prevBtn"
                  type="button"
                  aria-label="Previous item"
                  onClick={() => step(-1)}
                >
                  ←
                </button>
                <div className="dots" id="dots" role="tablist" aria-label="Signature items">
                  {HERO_ITEMS.map((h, i) => (
                    <button
                      key={h.name}
                      type="button"
                      className={`dot${i === active ? " on" : ""}`}
                      aria-label={`Show ${h.name}`}
                      onClick={() => {
                        lastInteractRef.current = Date.now();
                        if (detail) closeDetail();
                        goTo(i);
                      }}
                    >
                      <i />
                    </button>
                  ))}
                </div>
                <button
                  className="arrow-btn"
                  id="nextBtn"
                  type="button"
                  aria-label="Next item"
                  onClick={() => step(1)}
                >
                  →
                </button>
              </div>

              <div className="hero-links">
                <a
                  href="#guest-list"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection("guest-list");
                  }}
                >
                  Join Guest List
                </a>
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection("menu");
                  }}
                >
                  Explore Menus
                </a>
              </div>
              <p className="hero-intro">
                Step into the mystique and grandeur of the otherworld. An alchemy of elevated
                mixology, artisanal cuisine, and unparalleled ambiance awaits.
              </p>
            </div>

            <div className="detail-panel" id="detailPanel">
              <button
                className="back-link"
                id="backBtn"
                type="button"
                onClick={() => {
                  lastInteractRef.current = Date.now();
                  closeDetail();
                }}
              >
                ← Back to the table
              </button>
              <p className="counter">
                <span className="rule" />
                <span className="cat" id="detailCat">
                  {detailHero.cat}
                </span>
              </p>
              <h1 id="detailName">{renderStyledName(detailHero)}</h1>
              <p className="desc" id="detailDesc">
                {detailHero.desc}
              </p>
              <div className="price-row" style={{ marginBottom: 14 }}>
                <span className="price">
                  <sup>$</sup>
                  <span id="detailPrice">{detailPriceLabel}</span>
                </span>
              </div>
              <div className="qty-row">
                <div className="stepper" aria-label="Quantity">
                  <button
                    type="button"
                    id="qtyMinus"
                    aria-label="One less"
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <output id="qtyOut">{detailQty}</output>
                  <button
                    type="button"
                    id="qtyPlus"
                    aria-label="One more"
                    onClick={() => setDetailQty((q) => Math.min(20, q + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                className={`btn btn-gold add-btn${addedFeedback ? " added" : ""}`}
                id="addBtn"
                type="button"
                onClick={handleAddClick}
              >
                {addedFeedback ? "Added ✓ to your chit" : "Add to your chit"}
              </button>
              <p className="hero-intro" style={{ display: "block" }}>
                Note it on your chit below — just for yourself, nothing is sent anywhere.
              </p>
            </div>
          </div>
        </div>
        <p className="drag-hint">Drag the table to turn it</p>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track" id="marqueeTrack">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={`${word}-${idx}`}>
              {word} <b>✦</b>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
