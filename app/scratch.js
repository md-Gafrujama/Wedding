"use client";

import { useEffect, useRef, useState } from "react";
import { petalBurst } from "./petals";

const CELLS = 14;

/** Gold foil over the date. Guests rub it off, or use the button. */
export default function ScratchDate() {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);
  const [done, setDone] = useState(false);

  function reveal() {
    setDone(true);
    navigator.vibrate?.(30);
    petalBurst(cardRef.current);
  }

  useEffect(() => {
    if (done) return;
    const canvas = canvasRef.current;
    const g = canvas.getContext("2d");
    const seen = new Set();
    let w, h, last;

    const paint = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalCompositeOperation = "source-over";
      const foil = g.createLinearGradient(0, 0, w, h);
      [
        [0, "#b98a3e"],
        [0.22, "#f0d597"],
        [0.4, "#c99c50"],
        [0.58, "#f7e4b4"],
        [0.76, "#bd8d42"],
        [1, "#e6c581"]
      ].forEach(([at, c]) => foil.addColorStop(at, c));
      g.fillStyle = foil;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = i % 2 ? "rgba(255,250,225,.28)" : "rgba(110,70,20,.13)";
        g.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
      }
      g.lineWidth = 34;
      g.lineCap = g.lineJoin = "round";
      g.globalCompositeOperation = "destination-out";
      seen.clear();
    };
    const move = (e) => {
      if (!last) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      g.beginPath();
      g.moveTo(last.x, last.y);
      g.lineTo(x, y);
      g.stroke();
      const steps = Math.ceil(Math.hypot(x - last.x, y - last.y) / 8) || 1;
      for (let i = 0; i <= steps; i++) {
        const cx = Math.floor(((last.x + ((x - last.x) * i) / steps) / w) * CELLS);
        const cy = Math.floor(((last.y + ((y - last.y) * i) / steps) / h) * CELLS);
        if (cx >= 0 && cy >= 0 && cx < CELLS && cy < CELLS) seen.add(cy * CELLS + cx);
      }
      last = { x, y };
      if (seen.size > CELLS * CELLS * 0.26) {
        last = null;
        reveal();
      }
    };
    const down = (e) => {
      const r = canvas.getBoundingClientRect();
      last = { x: e.clientX - r.left, y: e.clientY - r.top };
      canvas.setPointerCapture(e.pointerId);
      cardRef.current.classList.add("touched");
      move(e);
    };
    const up = () => (last = null);

    paint();
    const watch = new ResizeObserver(() => {
      if (canvas.clientWidth !== w || canvas.clientHeight !== h) paint();
    });
    watch.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      watch.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [done]);

  return (
    <div className={`scratch${done ? " done" : ""}`} ref={cardRef}>
      <div className="plaque">
        <div className="plaque-in">
          <p className="date" aria-live="polite" aria-hidden={!done}>
            <span>Wednesday</span>
            <strong>24</strong>
            <span>March 2027</span>
            <em>7 o’clock in the evening</em>
          </p>
          <canvas ref={canvasRef} aria-hidden="true" />
          <span className="scratch-cue" aria-hidden="true">
            Scratch the gold
          </span>
        </div>
      </div>
      <button type="button" className="text-button" onClick={reveal} disabled={done}>
        Or tap here to reveal it
      </button>
    </div>
  );
}
