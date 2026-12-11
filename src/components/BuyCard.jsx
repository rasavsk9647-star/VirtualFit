import { useEffect, useRef, useState } from "react";
import { EASE, SIZES } from "../data/items";

function RollLine({ text, className, reduced }) {
  const containerRef = useRef(null);
  const shownRef = useRef(text);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (reduced) {
      el.innerHTML = `<span>${text}</span>`;
      shownRef.current = text;
      return;
    }
    if (shownRef.current === text) return;
    shownRef.current = text;

    const prev = el.querySelector("span:last-child");
    if (prev) {
      const aOut = prev.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-110%)" }],
        { duration: 620, easing: EASE, fill: "forwards" }
      );
      aOut.onfinish = () => prev.remove();
    }

    const next = document.createElement("span");
    next.textContent = text;
    next.style.position = "absolute";
    next.style.inset = "0";
    el.appendChild(next);

    const aIn = next.animate(
      [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }],
      { duration: 620, easing: EASE, fill: "forwards" }
    );
    aIn.onfinish = () => {
      next.style.position = "";
      next.style.inset = "";
      aIn.cancel();
    };
  }, [text, reduced]);

  return (
    <div className={`ln ${className}`} ref={containerRef}>
      <span>{text}</span>
    </div>
  );
}

export default function BuyCard({
  items,
  isBottoms,
  categoryKey,
  activeIndex,
  selectedSize,
  onSelectSize,
  reduced,
}) {
  const item = items[activeIndex >= 0 ? activeIndex : 0] || items[0];
  const [colorIdx, setColorIdx] = useState(0);
  const thumbRef = useRef(null);

  useEffect(() => {
    setColorIdx(0);
    if (!reduced && thumbRef.current) {
      thumbRef.current.animate(
        [{ transform: "translateY(70%) scale(.8)" }, { transform: "translateY(0) scale(1)" }],
        { duration: 650, easing: EASE }
      );
    }
  }, [activeIndex, categoryKey, reduced]);

  const activeColor = item.c[colorIdx] || item.c[0];

  return (
    <section className="buy glass" aria-label="Selected garment">
      <div className={`thumb${isBottoms ? " is-bottoms" : ""}`}>
        <div
          className="tg"
          ref={thumbRef}
          style={{ backgroundPosition: `${item.g[0]}% ${item.g[1]}%` }}
        />
      </div>

      <div className="info">
        <RollLine text={item.n} className="bname" reduced={reduced} />
        <RollLine text={`$${item.p}`} className="bprice" reduced={reduced} />
      </div>

      <div className="sizes">
        <span className="slabel">Size</span>
        <div className="chips">
          {SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              className={`chip ${selectedSize === sz ? "active" : ""}`}
              onClick={() => onSelectSize(sz)}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      <div className="colors">
        <RollLine text={`Color · ${activeColor[0]}`} className="clabel" reduced={reduced} />
        <div className="dots">
          {item.c.map(([cname, hex], i) => (
            <button
              key={cname}
              type="button"
              className={`dot ${colorIdx === i ? "active" : ""}`}
              style={{ background: hex }}
              aria-label={cname}
              onClick={() => setColorIdx(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
