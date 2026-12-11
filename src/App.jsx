import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "./data/items";
import RoomBackground from "./components/RoomBackground";
import GhostWordmark from "./components/GhostWordmark";
import TabBar from "./components/TabBar";
import ToolRail from "./components/ToolRail";
import GarmentArc from "./components/GarmentArc";
import ModelScanner from "./components/ModelScanner";
import NavArrows from "./components/NavArrows";
import BuyCard from "./components/BuyCard";
import GlassCursor from "./components/GlassCursor";

export default function App() {
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const [activeIndex, setActiveIndex] = useState(-1);
  const [lastTopIndex, setLastTopIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [categoryKey, setCategoryKey] = useState(0);
  const [activeTool, setActiveTool] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");

  const currentCategory = CATEGORIES[categoryKey] || CATEGORIES[0];

  const roomRef = useRef(null);
  const ghostRef = useRef(null);
  const ghostLetterRefs = useRef([]);
  const cardRefs = useRef([]);
  const cursorRef = useRef(null);

  const stateRef = useRef({
    W: typeof window !== "undefined" ? window.innerWidth : 1280,
    H: typeof window !== "undefined" ? window.innerHeight : 720,
    XS: [0, 0.215, 0.345, 0.432, 0.49, 0.52],
    pos: 0,
    target: 0,
    shownIdx: -1,
    intro: reduced ? 1 : 0,
    px: 0,
    py: 0,
    sx: 0,
    sy: 0,
    cx: typeof window !== "undefined" ? window.innerWidth / 2 : 640,
    cy: typeof window !== "undefined" ? window.innerHeight / 2 : 360,
    tx: typeof window !== "undefined" ? window.innerWidth / 2 : 640,
    ty: typeof window !== "undefined" ? window.innerHeight / 2 : 360,
    dragging: false,
    startX: 0,
    p0: 0,
    moved: 0,
    downCard: null,
    lastX: 0,
    lastT: 0,
    vx: 0,
    wheelAcc: 0,
    lastWheel: 0,
    categoryKey: 0,
  });

  const seeds = useMemo(() => Array.from({ length: 10 }, (_, i) => i * 1.37), []);

  useEffect(() => {
    const img = new Image();
    img.src = `/assets/combo-${lastTopIndex}.png`;
  }, [lastTopIndex]);

  useEffect(() => {
    const s = stateRef.current;

    const layout = () => {
      s.W = window.innerWidth;
      s.H = window.innerHeight;
      const phone = s.W < 768;
      const cw = phone ? Math.min(0.30 * s.W, 170) : Math.min(0.148 * s.W, 0.33 * s.H);
      document.documentElement.style.setProperty("--CW", `${cw}px`);
      s.XS = phone ? [0, 0.36, 0.5, 0.56, 0.6, 0.62] : [0, 0.215, 0.345, 0.432, 0.49, 0.52];
    };

    layout();
    window.addEventListener("resize", layout);

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") s.target -= 1;
      else if (e.key === "ArrowRight") s.target += 1;
    };

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      s.wheelAcc += delta;
      const now = performance.now();
      if (Math.abs(s.wheelAcc) > 60 && now - s.lastWheel >= 260) {
        s.target += Math.sign(s.wheelAcc);
        s.wheelAcc = 0;
        s.lastWheel = now;
      }
    };

    const onPointerMove = (e) => {
      s.tx = e.clientX;
      s.ty = e.clientY;
      s.px = s.tx / s.W - 0.5;
      s.py = s.ty / s.H - 0.5;
      const cur = cursorRef.current;
      if (!cur) return;
      cur.style.opacity = "1";
      if (!s.dragging) {
        const el = document.elementFromPoint(s.tx, s.ty);
        if (el && el.closest("button")) cur.dataset.mode = "btn";
        else if (el && el.closest(".card")) cur.dataset.mode = "try";
        else if (el && el.closest(".tabs, .rail, .buy")) cur.dataset.mode = "";
        else if (el && el.closest(".stage")) cur.dataset.mode = "drag";
        else cur.dataset.mode = "";
      }
    };

    const onPointerDown = () => {
      if (cursorRef.current) cursorRef.current.classList.add("down");
    };
    const onPointerUp = () => {
      if (cursorRef.current) cursorRef.current.classList.remove("down");
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    const xAt = (a) => {
      const idx = Math.min(a, 5);
      const i0 = Math.floor(idx);
      const i1 = Math.min(5, i0 + 1);
      const f = idx - i0;
      return (s.XS[i0] + (s.XS[i1] - s.XS[i0]) * f) * s.W;
    };

    let rafId = 0;
    const frame = (now) => {
      const t = now * 0.001;

      if (reduced) {
        s.pos = s.target;
        s.intro = 1;
      } else {
        if (!s.dragging) s.pos += (s.target - s.pos) * 0.11;
        s.intro = Math.min(1, s.intro + 0.012);
      }
      const ie = 1 - Math.pow(1 - s.intro, 3);

      s.sx += (s.px - s.sx) * 0.06;
      s.sy += (s.py - s.sy) * 0.06;

      s.cx += (s.tx - s.cx) * 0.22;
      s.cy += (s.ty - s.cy) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${s.cx}px, ${s.cy}px, 0)`;
      }

      if (roomRef.current) {
        roomRef.current.style.transform = `translate3d(${-s.sx * 22}px, ${-s.sy * 14}px, 0) scale(${1.08 - 0.03 * ie})`;
      }
      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate(calc(-50% - ${s.sx * 40}px), ${-s.sy * 16}px)`;
      }
      ghostLetterRefs.current.forEach((span, i) => {
        if (span) {
          span.style.transform = `translateY(${(1 - ie) * (60 + 30 * i)}px)`;
        }
      });

      for (let i = 0; i < 10; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const u = (((i - s.pos + 5) % 10) + 10) % 10 - 5;
        const a = Math.abs(u);
        const sg = Math.sign(u);
        const x = sg * xAt(a) * ie;

        let sc, z, op, ry, blur = 0;
        if (a < 1) {
          sc = 0.55 + 0.45 * a;
          z = -260 * (1 - a);
          op = a;
          ry = -sg * 16 * a;
        } else {
          sc = 1 / (1 + 0.3 * Math.pow(a - 1, 1.15));
          z = -110 * (a - 1);
          ry = -sg * (16 + 9 * Math.min(2, a - 1));
          blur = Math.max(0, a - 1.6) * 2.4;
          op = a > 3.4 ? Math.max(0, 1 - (a - 3.4) / 0.8) : 1;
        }

        ry += s.sx * 10;
        const bob = reduced ? 0 : Math.sin(t * 1.1 + seeds[i]) * s.H * 0.006 * Math.min(1, a);
        const y = bob - (1 - sc) * s.H * 0.04;
        const finalOp = op * ie;

        if (finalOp < 0.01) {
          el.style.visibility = "hidden";
        } else {
          el.style.visibility = "visible";
          el.style.opacity = finalOp.toFixed(3);
          el.style.zIndex = a < 1 ? 1 : Math.round(100 - 10 * a);
          el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
          el.style.transform =
            `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) perspective(1300px) translateZ(${z.toFixed(2)}px) ` +
            `rotateY(${ry.toFixed(2)}deg) rotateX(${(-s.sy * 6).toFixed(2)}deg) scale(${(sc * (0.6 + 0.4 * ie)).toFixed(4)})`;
        }
      }

      if (!s.dragging && Math.abs(s.target - s.pos) < 0.02) {
        const idx = ((Math.round(s.target) % 5) + 5) % 5;
        if (idx !== s.shownIdx) {
          s.shownIdx = idx;
          setActiveIndex(idx);
          if (s.categoryKey === 0) setLastTopIndex(idx);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reduced, seeds]);

  const handleStagePointerDown = useCallback((e) => {
    const s = stateRef.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.lastX = e.clientX;
    s.lastT = performance.now();
    s.p0 = s.pos;
    s.moved = 0;
    s.vx = 0;
    s.downCard = e.target.closest(".card");
    e.currentTarget.setPointerCapture(e.pointerId);
    if (cursorRef.current) {
      cursorRef.current.dataset.mode = "drag";
      cursorRef.current.classList.add("down");
    }
  }, []);

  const handleStagePointerMove = useCallback((e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const now = performance.now();
    const dx = e.clientX - s.startX;
    s.moved = Math.max(s.moved, Math.abs(dx));
    s.pos = s.p0 - dx / (s.XS[1] * s.W);
    const dt = Math.max(1, now - s.lastT);
    s.vx = (e.clientX - s.lastX) / dt;
    s.lastX = e.clientX;
    s.lastT = now;
  }, []);

  const handleStagePointerUp = useCallback(() => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (cursorRef.current) cursorRef.current.classList.remove("down");
    if (s.moved < 6 && s.downCard) {
      const i = Number(s.downCard.dataset.index);
      const base = Math.round(s.pos);
      const u = (((i - base + 5) % 10) + 10) % 10 - 5;
      s.target = base + u;
    } else {
      s.target = Math.round(s.pos - s.vx * 3.2);
    }
    s.downCard = null;
  }, []);

  const handleSelectTab = useCallback((i) => {
    setActiveTab(i);
    stateRef.current.target += 5;
    if (CATEGORIES[i] && i !== categoryKey) {
      setCategoryKey(i);
      stateRef.current.categoryKey = i;
      stateRef.current.shownIdx = -1;
      setActiveIndex(-1);
    }
  }, [categoryKey]);

  return (
    <>
      <RoomBackground ref={roomRef} />
      <GhostWordmark ref={ghostRef} letterRefs={ghostLetterRefs} />
      <TabBar activeTab={activeTab} onSelectTab={handleSelectTab} />
      <ToolRail activeTool={activeTool} onSelectTool={setActiveTool} />
      <GarmentArc
        items={currentCategory.items}
        isBottoms={currentCategory.isBottoms}
        cardRefs={cardRefs}
        reduced={reduced}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
      />
      <ModelScanner
        items={currentCategory.items}
        isBottoms={currentCategory.isBottoms}
        categoryKey={categoryKey}
        activeIndex={activeIndex}
        lastTopIndex={lastTopIndex}
        reduced={reduced}
      />
      <NavArrows
        onPrev={() => { stateRef.current.target -= 1; }}
        onNext={() => { stateRef.current.target += 1; }}
      />
      <BuyCard
        items={currentCategory.items}
        isBottoms={currentCategory.isBottoms}
        categoryKey={categoryKey}
        activeIndex={activeIndex}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        reduced={reduced}
      />
      <GlassCursor ref={cursorRef} />
    </>
  );
}
