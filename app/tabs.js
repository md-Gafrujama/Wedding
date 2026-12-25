"use client";

import { useEffect, useState } from "react";
import { goFullscreen } from "./fullscreen";

const TABS = [
  ["fly", "Invite", "M4 7h16v11H4zM4 7l8 6 8-6"],
  ["when", "Date", "M5 6h14v13H5zM5 10h14M9 4v4M15 4v4"],
  ["events", "Events", "M9 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM15 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM12 3l2 2-2 3-2-3z"],
  ["venue", "Venue", "M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11ZM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"]
];
// The browser/status bar takes the colour of the section on screen.
const BAR = { fly: "#8d6a92", ayah: "#0d3b31", when: "#fbe3cd", events: "#7a1029", venue: "#fbe3cd", night: "#241d44" };

/** App-style bottom bar, phones and tablets only. */
export default function Tabs({ show }) {
  const [now, setNow] = useState("fly");

  useEffect(() => {
    const watch = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setNow(e.target.dataset.tab)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-tab]").forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.on = show ? now : "";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", show ? BAR[now] : "#a9745f");
  }, [now, show]);

  function go(id) {
    goFullscreen(); // opening Maps or the calendar ends fullscreen; the next tap restores it
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = document.querySelector(`[data-tab="${id}"]`).offsetTop;
    scrollTo({ top, behavior: calm ? "auto" : "smooth" });
  }

  return (
    <nav className={`tabs${show ? " show" : ""}`} aria-label="Sections" inert={!show}>
      {TABS.map(([id, label, path]) => (
        <button key={id} type="button" aria-current={now === id ? "true" : undefined} onClick={() => go(id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={path} />
          </svg>
          {label}
        </button>
      ))}
    </nav>
  );
}
