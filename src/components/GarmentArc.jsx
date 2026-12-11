import { useRef } from "react";
import { EASE } from "../data/items";

export default function GarmentArc({
  items,
  isBottoms,
  cardRefs,
  reduced,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}) {
  const sheenRefs = useRef([]);

  const handleEnter = (i) => {
    if (reduced) return;
    const sheen = sheenRefs.current[i];
    if (!sheen) return;
    sheen.animate(
      [{ transform: "translateX(-110%)" }, { transform: "translateX(110%)" }],
      { duration: 1000, easing: EASE }
    );
  };

  return (
    <main
      className="stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="arc">
        {Array.from({ length: 10 }, (_, i) => {
          const item = items[i % items.length];
          return (
            <div
              key={i}
              className={`card glass${isBottoms ? " is-bottoms" : ""}`}
              data-index={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onPointerEnter={() => handleEnter(i)}
            >
              <div
                className="g"
                style={{ backgroundPosition: `${item.g[0]}% ${item.g[1]}%` }}
              />
              <div className="cn">{item.n}</div>
              <div className="cp">${item.p}</div>
              <div
                className="sheen"
                ref={(el) => {
                  sheenRefs.current[i] = el;
                }}
              />
            </div>
          );
        })}
      </div>
    </main>
  );
}
