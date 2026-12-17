import expDrinksImg from "@/assets/exp-drinks.jpg";
import expFoodImg from "@/assets/exp-food.jpg";
import expRoomImg from "@/assets/exp-room.jpg";
import type { MenuTab } from "@/data/menuData";

interface ExperiencesSectionProps {
  onGoToMenuTab: (tab: MenuTab) => void;
  onScrollToSection: (id: string) => void;
}

export const ExperiencesSection = ({
  onGoToMenuTab,
  onScrollToSection,
}: ExperiencesSectionProps) => (
  <section className="block" id="experiences">
    <div className="wrap">
      <div className="sec-head">
        <div>
          <p className="eyebrow">The Experience</p>
          <h2 style={{ marginTop: 18 }}>
            Three ways to <em>feel the fume</em>
          </h2>
        </div>
        <p className="lede">
          Turn the table up top, or walk straight to the menu — drinks, food and the room itself,
          each with its own ritual.
        </p>
      </div>
      <div className="exp-grid">
        <button className="exp-card" type="button" onClick={() => onGoToMenuTab("drinks")}>
          <img
            src={expDrinksImg}
            alt="Bartender pouring a smoking violet cocktail into a coupe glass"
            loading="lazy"
          />
          <span className="exp-body">
            <span className="eyebrow">Mixology</span>
            <h3>Drinks</h3>
            <p>Signature cocktails, classics, champagne and full bottle service till late.</p>
            <span className="go">Explore drinks →</span>
          </span>
        </button>
        <button className="exp-card" type="button" onClick={() => onGoToMenuTab("food")}>
          <img
            src={expFoodImg}
            alt="Tacos with slaw and pico de gallo on a dark plate"
            loading="lazy"
          />
          <span className="exp-body">
            <span className="eyebrow">Kitchen</span>
            <h3>Food</h3>
            <p>Shareables, platters and desserts from the late kitchen — set your own table.</p>
            <span className="go">Explore food →</span>
          </span>
        </button>
        <a
          className="exp-card"
          href="#guest-list"
          onClick={(e) => {
            e.preventDefault();
            onScrollToSection("guest-list");
          }}
        >
          <img
            src={expRoomImg}
            alt="Gold and violet lounge glow, glowing embers and slow curling smoke over velvet booths"
            loading="lazy"
          />
          <span className="exp-body">
            <span className="eyebrow">Ambiance</span>
            <h3>The Room</h3>
            <p>
              Gold, glass and slow smoke in violet light — the late-night air the whole night moves
              through.
            </p>
            <span className="go">Reserve the night →</span>
          </span>
        </a>
      </div>
    </div>
  </section>
);
