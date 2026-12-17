import { FumeLogo } from "./FumeLogo";

interface EditorialFooterProps {
  onScrollToSection: (id: string) => void;
}

export const EditorialFooter = ({ onScrollToSection }: EditorialFooterProps) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onScrollToSection(id);
  };

  return (
    <footer className="fume-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <FumeLogo onClick={() => onScrollToSection("home")} />
            <p style={{ marginTop: 18 }}>
              Where elements collide. Bar hours 6PM to 10PM · After hours 10PM – late, Friday to
              Sunday. Physical government-issued ID at entry.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#home" onClick={(e) => handleNav(e, "home")}>
              Home
            </a>
            <a href="#fume" onClick={(e) => handleNav(e, "fume")}>
              Fume
            </a>
            <a href="#menu" onClick={(e) => handleNav(e, "menu")}>
              Menu
            </a>
            <a href="#guest-list" onClick={(e) => handleNav(e, "guest-list")}>
              Guest List
            </a>
            <a href="#door-policy" onClick={(e) => handleNav(e, "door-policy")}>
              Door Policy
            </a>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="tel:+14372653863">(437) 265-3863</a>
            <a href="mailto:fumebarr@gmail.com">fumebarr@gmail.com</a>
            <a
              href="https://www.instagram.com/fumelounge"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href="https://www.facebook.com/fumelounge/" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href="https://www.tiktok.com/@fume.lounge" target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fume+Lounge+Mississauga"
              target="_blank"
              rel="noopener noreferrer"
            >
              Directions — Mississauga
            </a>
          </div>
        </div>
        <div className="giant" aria-hidden="true">
          FUME
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} Fume Bar &amp; Lounge</span>
          <span>#FeelTheFume · Please enjoy responsibly</span>
        </div>
      </div>
    </footer>
  );
};
