import { useEffect, useRef } from "react";
import { SCAN_EASE } from "../data/items";

export default function ModelScanner({ items, isBottoms, categoryKey, activeIndex, lastTopIndex, reduced }) {
  const curRef = useRef(null);
  const nextRef = useRef(null);
  const gridRef = useRef(null);
  const scanRef = useRef(null);
  const animsRef = useRef([]);
  const prevCategoryRef = useRef(categoryKey);

  useEffect(() => {
    if (activeIndex < 0) return;
    const item = items[activeIndex];
    if (!item) return;

    const mCur = curRef.current;
    const mNext = nextRef.current;
    const mGrid = gridRef.current;
    const mScan = scanRef.current;
    if (!mCur || !mNext || !mGrid || !mScan) return;

    animsRef.current.forEach((a) => a.cancel());
    animsRef.current = [];

    if (prevCategoryRef.current !== categoryKey) {
      prevCategoryRef.current = categoryKey;
      mCur.style.opacity = "0";
    }

    mNext.style.backgroundPositionX = `${item.m}%`;

    if (reduced) {
      mCur.style.backgroundPositionX = `${item.m}%`;
      mCur.style.opacity = "1";
      mNext.style.clipPath = "inset(0 0 100% 0)";
      return;
    }

    const clipAnim = mNext.animate(
      [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }],
      { duration: 950, easing: SCAN_EASE, fill: "forwards" }
    );
    const gridAnim = mGrid.animate(
      [
        { clipPath: "inset(0 0 100% 0)", offset: 0 },
        { clipPath: "inset(0 0 0 0)", offset: 0.5 },
        { clipPath: "inset(100% 0 0 0)", offset: 1 },
      ],
      { duration: 1092, easing: SCAN_EASE, fill: "forwards" }
    );
    const scanAnim = mScan.animate(
      [
        { top: "0%", transform: "scaleX(.2)", opacity: 0, offset: 0 },
        { top: "6%", transform: "scaleX(1)", opacity: 1, offset: 0.08 },
        { top: "94%", transform: "scaleX(1)", opacity: 1, offset: 0.92 },
        { top: "100%", transform: "scaleX(.2)", opacity: 0, offset: 1 },
      ],
      { duration: 950, easing: SCAN_EASE, fill: "forwards" }
    );
    const settleAnim = mNext.animate(
      [{ transform: "scale(1.012)" }, { transform: "scale(1)" }],
      { duration: 1250, easing: "ease-out", fill: "forwards" }
    );

    animsRef.current = [clipAnim, gridAnim, scanAnim, settleAnim];
    clipAnim.onfinish = () => {
      mCur.style.backgroundPositionX = `${item.m}%`;
      mCur.style.opacity = "1";
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
    };

    return () => {
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
    };
  }, [items, categoryKey, activeIndex, reduced]);

  const comboStyle = isBottoms
    ? { backgroundImage: `url("/assets/combo-${lastTopIndex ?? 0}.png")` }
    : undefined;

  return (
    <div className={`model${isBottoms ? " is-bottoms" : ""}`} aria-hidden="true">
      <div id="mCur" ref={curRef} style={comboStyle} />
      <div id="mNext" ref={nextRef} style={comboStyle} />
      <div className="grid" ref={gridRef} />
      <div className="scan" ref={scanRef} />
    </div>
  );
}
