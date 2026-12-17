import { useEffect, useState } from "react";
import { FumeLogo } from "./FumeLogo";

interface HeaderBarProps {
  chitCount: number;
  onScrollToSection: (id: string) => void;
  onChitButtonClick: () => void;
}

export const HeaderBar = ({ chitCount, onScrollToSection, onChitButtonClick }: HeaderBarProps) => {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (chitCount === 0) return;
    setPulse(true);
    const t = window.setTimeout(() => setPulse(false), 320);
    return () => window.clearTimeout(t);
  }, [chitCount]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onScrollToSection(id);
  };

  return (
    <header className="fume-header">
      <div className="wrap head-in">
        <FumeLogo onClick={() => onScrollToSection("home")} />
        <nav className="main" aria-label="Main">
          <a href="#home" onClick={(e) => handleNavClick(e, "home")}>
            Home
          </a>
          <a href="#fume" onClick={(e) => handleNavClick(e, "fume")}>
            Fume
          </a>
          <a href="#menu" onClick={(e) => handleNavClick(e, "menu")}>
            Menu
          </a>
          <a href="#guest-list" onClick={(e) => handleNavClick(e, "guest-list")}>
            Guest List
          </a>
          <a href="#door-policy" onClick={(e) => handleNavClick(e, "door-policy")}>
            Door Policy
          </a>
        </nav>
        <div className="head-actions">
          <button className="table-btn" id="headTableBtn" type="button" onClick={onChitButtonClick}>
            <span className="tb-label">Your Chit</span>
            <span className={`table-count${pulse ? " pulse" : ""}`} id="headCount">
              {chitCount}
            </span>
          </button>
          <a
            className="reserve-pill"
            href="#guest-list"
            onClick={(e) => handleNavClick(e, "guest-list")}
          >
            Reserve
          </a>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Main mobile">
        <a href="#home" onClick={(e) => handleNavClick(e, "home")}>
          Home
        </a>
        <a href="#fume" onClick={(e) => handleNavClick(e, "fume")}>
          Fume
        </a>
        <a href="#menu" onClick={(e) => handleNavClick(e, "menu")}>
          Menu
        </a>
        <a href="#guest-list" onClick={(e) => handleNavClick(e, "guest-list")}>
          Guest List
        </a>
        <a href="#door-policy" onClick={(e) => handleNavClick(e, "door-policy")}>
          Door
        </a>
      </nav>
    </header>
  );
};
