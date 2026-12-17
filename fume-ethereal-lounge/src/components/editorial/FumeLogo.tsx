interface FumeLogoProps {
  onClick?: () => void;
}

export const FumeLogo = ({ onClick }: FumeLogoProps) => (
  <a
    className="logo"
    href="#home"
    aria-label="Fume Bar and Lounge — home"
    onClick={(e) => {
      if (onClick) {
        e.preventDefault();
        onClick();
      }
    }}
  >
    <svg viewBox="0 0 48 48" fill="none" stroke="#eab308" strokeWidth="1.6" aria-hidden="true">
      <path d="M24 4 44 40 H4 Z" />
      <path d="M24 13 37 36 H11 Z" opacity=".65" />
      <path d="M24 22 30.5 33 H17.5 Z" opacity=".4" />
    </svg>
    <span>
      <span className="logo-name">FUME</span>
      <span className="logo-sub">BAR &amp; LOUNGE</span>
    </span>
  </a>
);
