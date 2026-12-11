import { useEffect, useRef } from "react";
import { TABS } from "../data/items";

export default function TabBar({ activeTab, onSelectTab }) {
  const pillRef = useRef(null);
  const btnRefs = useRef([]);

  useEffect(() => {
    const updatePill = () => {
      const btn = btnRefs.current[activeTab];
      const pill = pillRef.current;
      if (!btn || !pill) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeTab]);

  return (
    <nav className="tabs glass" aria-label="Categories">
      <div className="pill" ref={pillRef} />
      {TABS.map((label, i) => (
        <button
          key={label}
          type="button"
          ref={(el) => {
            btnRefs.current[i] = el;
          }}
          className={activeTab === i ? "active" : ""}
          onClick={() => onSelectTab(i)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
