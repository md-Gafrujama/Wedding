"use client";

import { useEffect, useRef } from "react";

const CELL = 128; // petals.webp holds eight photographed rose petals side by side

/** Drifting petals. Fire `window.dispatchEvent(new CustomEvent("petals", {detail:{x,y}}))` for a burst. */
export default function Petals() {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const g = canvas.getContext("2d");
    const sheet = new Image();
    sheet.src = "/scene/petals.webp";
    const list = [];
    let w, h, raf, last;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const make = (extra) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      fall: 24 + Math.random() * 34,
      size: 15 + Math.random() * 17,
      turn: Math.random() * 6.3,
      spin: (Math.random() - 0.5) * 1.6,
      phase: Math.random() * 6.3,
      cell: (Math.random() * 8) | 0,
      ...extra
    });
    const burst = ({ detail }) => {
      for (let i = 0; i < 32; i++) {
        const a = Math.random() * 6.3;
        const v = 120 + Math.random() * 420;
        list.push(
          make({ x: detail.x, y: detail.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, fall: 90 + Math.random() * 90, once: true })
        );
      }
    };
    const frame = (t) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      g.clearRect(0, 0, w, h);
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        const drag = Math.exp(-1.9 * dt);
        p.vx *= drag;
        p.vy *= drag;
        p.phase += dt;
        p.turn += p.spin * dt;
        p.x += (p.vx + Math.sin(p.phase * 1.3) * 18) * dt;
        p.y += (p.vy + p.fall) * dt;
        if (p.y > h + 24) {
          if (p.once) {
            list.splice(i, 1);
            continue;
          }
          p.y = -24;
          p.x = Math.random() * w;
        }
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.turn);
        g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.phase * 1.1))); // tumble
        if (sheet.complete && sheet.naturalWidth) {
          g.drawImage(sheet, p.cell * CELL, 0, CELL, CELL, -p.size / 2, -p.size / 2, p.size, p.size);
        }
        g.restore();
      }
      raf = requestAnimationFrame(frame);
    };

    size();
    for (let i = 0; i < (w < 700 ? 7 : 15); i++) list.push(make());
    raf = requestAnimationFrame(frame);
    addEventListener("resize", size);
    addEventListener("petals", burst);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("petals", burst);
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

export function petalBurst(el) {
  const r = el.getBoundingClientRect();
  dispatchEvent(
    new CustomEvent("petals", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } })
  );
}
