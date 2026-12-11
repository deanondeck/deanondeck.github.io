"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 320);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed",
        right: "clamp(16px, 2vw, 24px)",
        bottom: "clamp(16px, 2vw, 24px)",
        zIndex: 60,
        display: "grid",
        placeItems: "center",
        width: 48,
        height: 48,
        padding: 0,
        border: "1px solid rgba(224, 190, 119, 0.9)",
        borderRadius: "50%",
        background: "rgba(9, 27, 48, 0.94)",
        color: "#e0be77",
        boxShadow: "0 4px 18px rgba(0, 0, 0, 0.28)",
        cursor: "pointer",
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
