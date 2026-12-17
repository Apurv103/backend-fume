import { useEffect, useRef } from "react";

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export const QrModal = ({ open, onClose }: QrModalProps) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const menuUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/menu`
      : "https://fume-ethereal-loungee.vercel.app/menu";

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=480x480&margin=16&color=eab308&bgcolor=14101c&data=${encodeURIComponent(
    menuUrl
  )}`;

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={`modal${open ? " open" : ""}`}
      id="qrModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qrTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          ref={closeBtnRef}
          className="modal-x"
          id="qrClose"
          type="button"
          aria-label="Close QR code"
          onClick={onClose}
        >
          ✕
        </button>
        <p className="eyebrow">Table Service</p>
        <h3 id="qrTitle">Scan for the menu</h3>
        <p>Print or display this code at the table — guests scan to browse drinks and food with prices.</p>
        {open && <img className="qr" id="qrImg" src={qrSrc} alt="QR code linking to the Fume menu" />}
        <p id="qrCaption" style={{ fontSize: 12.5 }}>
          {menuUrl.replace(/^https?:\/\//, "")}
        </p>
        <a
          className="btn btn-gold"
          id="qrSave"
          href={qrSrc}
          download="fume-menu-qr.png"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginTop: 18 }}
        >
          Save QR image
        </a>
      </div>
    </div>
  );
};
