"use client";

import { useEffect, useRef, useState } from "react";

const WEDDING_AT = new Date("2027-03-24T19:00:00+05:30");

function pad(value) {
  return String(value).padStart(2, "0");
}

function timeLeft(now) {
  const diff = WEDDING_AT.getTime() - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false
  };
}

const PAGES = [
  {
    src: "/pages/page-04-invitation.png",
    title: "The Wedding",
    alt: "Wedding invitation for Gafrujama and Sanjeeda, Wednesday 24 March 2027."
  },
  {
    src: "/pages/page-05-countdown.png",
    title: "Countdown",
    alt: "Wedding countdown to the celebration."
  },
  {
    src: "/pages/page-06-events.png",
    title: "Events",
    alt: "Mehndi, Sangeet, wedding ceremony, and reception."
  },
  {
    src: "/pages/page-07-venue.png",
    title: "Venue",
    alt: "Ramnagar Wedding Hall, Bihar."
  },
  {
    src: "/pages/page-08-thankyou.png",
    title: "Thank You",
    alt: "Thank you for being a part of our special journey."
  }
];

function Flower({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="34" cy="78" rx="16" ry="7" transform="rotate(-40 34 78)" fill="#6f9a74" />
      <ellipse cx="86" cy="76" rx="15" ry="6" transform="rotate(38 86 76)" fill="#5f8a66" />
      <ellipse cx="46" cy="58" rx="16" ry="22" transform="rotate(-24 46 58)" fill="#a33b4c" />
      <ellipse cx="72" cy="56" rx="16" ry="22" transform="rotate(22 72 56)" fill="#c45b6c" />
      <ellipse cx="58" cy="50" rx="14" ry="18" fill="#e7a8b0" />
      <circle cx="58" cy="54" r="6" fill="#6e2432" />
      <circle cx="58" cy="54" r="2.4" fill="#e7c98a" />
      <circle cx="28" cy="46" r="3" fill="#f4d2d6" />
      <circle cx="92" cy="44" r="2.4" fill="#f4d2d6" />
      <circle cx="40" cy="34" r="2" fill="#e7c98a" />
    </svg>
  );
}

function chime() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  [523.25, 659.25, 783.99].forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + index * 0.11;
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 1.15);
  });
  window.setTimeout(() => ctx.close(), 2200);
}

export default function Invitation() {
  const [phase, setPhase] = useState("cover");
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [turning, setTurning] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const lock = useRef(false);
  const timers = useRef([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const showClock = phase === "browse" && page === 1;
  useEffect(() => {
    if (!showClock) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [showClock]);

  const left = timeLeft(now);

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }

  function later(fn, ms) {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }

  function openCover() {
    if (phase !== "cover") return;
    playMusic(true);
    setPhase("sealed");
  }

  function openBox() {
    if (phase !== "sealed" || lock.current) return;
    lock.current = true;
    playMusic(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("browse");
      return;
    }
    clearTimers();
    setPhase("opening");
    chime();
    later(() => setPhase("rising"), 1100);
    later(() => setPhase("browse"), 2500);
  }

  function closeInvite() {
    if (phase !== "browse") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPage(0);
      setPhase("sealed");
      lock.current = false;
      return;
    }
    clearTimers();
    setPhase("revealed");
    later(() => setPhase("closing"), 50);
    later(() => {
      setPage(0);
      setPhase("sealed");
      lock.current = false;
    }, 1150);
  }

  function go(next) {
    const target = Math.max(0, Math.min(PAGES.length - 1, next));
    if (target === page || turning) return;
    setDir(target > page ? 1 : -1);
    setTurning(true);
    later(() => {
      setPage(target);
      setTurning(false);
    }, 420);
  }

  function forward() {
    if (phase === "cover") openCover();
    else if (phase === "sealed") openBox();
    else if (phase === "browse" && page === PAGES.length - 1) closeInvite();
    else if (phase === "browse") go(page + 1);
  }

  function back() {
    if (phase === "sealed") setPhase("cover");
    else if (phase === "browse") go(page - 1);
  }

  useEffect(() => {
    function onKey(event) {
      if (event.key === "ArrowRight" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        forward();
      }
      if (event.key === "ArrowLeft") back();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, page]);

  const touchX = useRef(null);
  const audioRef = useRef(null);
  const startedMusic = useRef(false);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);

  function playMusic(force = false) {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted && !force) return;
    if (force) {
      setMuted(false);
      audio.muted = false;
    }
    audio.volume = 0.55;
    if (!audio.paused && !audio.ended) {
      setPlaying(true);
      startedMusic.current = true;
      return;
    }
    const kick = () => {
      const pending = audio.play();
      if (!pending) return;
      pending
        .then(() => {
          startedMusic.current = true;
          setPlaying(true);
        })
        .catch(() => setPlaying(false));
    };
    if (audio.readyState >= 2) kick();
    else {
      const onReady = () => {
        audio.removeEventListener("canplay", onReady);
        kick();
      };
      audio.addEventListener("canplay", onReady);
      audio.load();
    }
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
  }, []);

  const label =
    phase === "cover"
      ? "Invitation"
      : phase === "sealed"
        ? "Envelope"
        : phase === "browse"
          ? PAGES[page].title
          : "Opening";

  const hint =
    phase === "cover"
      ? "Tap to open the invitation"
      : phase === "sealed"
        ? "Tap the envelope to open"
        : phase === "browse" && page === PAGES.length - 1
          ? "Tap to close"
          : phase === "browse"
            ? "Tap to continue"
            : phase === "closing"
              ? "Closing…"
              : "Opening…";

  const petals = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"];
  const showPetals = phase === "cover" || phase === "opening" || phase === "rising";

  return (
    <div className={`shell${phase === "cover" ? " is-cover" : ""}`}>
      <div className="ambiance" aria-hidden="true" />
      <audio
        ref={audioRef}
        src="/music/wedding.mp3"
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          startedMusic.current = true;
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      {showPetals && (
        <div className="petals" aria-hidden="true">
          {petals.map((id) => (
            <span key={id} className={`petal ${id}`} />
          ))}
        </div>
      )}
      <div className="side left" aria-hidden="true" />
      <div className="side right" aria-hidden="true" />
      <header className="topbar">
        <div className="top-row">
          <p className="page-label">{label}</p>
          <button
            type="button"
            className={`music${muted ? " is-off" : ""}${playing && !muted ? " is-live" : ""}`}
            aria-label={!playing || muted ? "Play wedding music" : "Mute wedding music"}
            onClick={(event) => {
              event.stopPropagation();
              const audio = audioRef.current;
              if (!audio) return;
              if (!startedMusic.current || audio.paused) {
                playMusic(true);
                return;
              }
              const next = !muted;
              setMuted(next);
              audio.muted = next;
              if (!next) playMusic(true);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 10v4h3l4 3V7L7 10H4z" />
              {muted ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 9.5a3 3 0 0 1 0 5M18.2 7a6 6 0 0 1 0 10" />}
            </svg>
          </button>
        </div>
        <h1 className="couple">
          Gafrujama <span>&amp;</span> Sanjeeda
        </h1>
        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
      </header>

      <main className="stage">
        <div
          className={`frame phase-${phase}`}
          style={{ "--dir": dir }}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null) return;
            const delta = event.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(delta) < 48) return;
            if (delta < 0) forward();
            else back();
          }}
        >
          {phase === "cover" && (
            <div className="florals" aria-hidden="true">
              <Flower className="bloom tl" />
              <Flower className="bloom tr" />
              <Flower className="bloom bl" />
              <Flower className="bloom br" />
            </div>
          )}
          {phase !== "browse" ? (
            <button type="button" className={`box phase-${phase}`} onClick={forward} aria-label={hint}>
              <img className="under" src="/pages/page-03-opening.png" alt="" />
              <img className="letter" src="/pages/page-04-invitation.png" alt={PAGES[0].alt} />
              <span className="lid">
                <img className="lid-cover" src="/pages/page-01-cover.png" alt="" />
                <img className="lid-seal" src="/pages/page-02-envelope.png" alt="" />
                <span className="seal-glow" aria-hidden="true" />
              </span>
              <span className="frame-edge" aria-hidden="true" />
              <span className="burst" aria-hidden="true" />
              <i className="spark s1" />
              <i className="spark s2" />
              <i className="spark s3" />
              <i className="spark s4" />
              <i className="spark s5" />
              <i className="spark s6" />
            </button>
          ) : (
            <button type="button" className={`sheet${turning ? " is-closing" : ""}`} onClick={forward} aria-label={PAGES[page].alt}>
              <img key={PAGES[page].src} src={PAGES[page].src} alt={PAGES[page].alt} />
              <span className="frame-edge" aria-hidden="true" />
              <span className="shimmer" aria-hidden="true" />
              {page === 1 && (
                <div className="count-cover">
                  <p className="count-title">Wedding Countdown</p>
                  <div className="live-count" role="timer" aria-live="off" aria-label={left.done ? "The wedding celebration has begun" : `${left.days} days, ${left.hours} hours, ${left.minutes} minutes until the wedding`}>
                    <div className="unit"><strong key={`d-${left.days}`}>{left.days}</strong><span>Days</span></div>
                    <div className="unit"><strong key={`h-${left.hours}`}>{pad(left.hours)}</strong><span>Hrs</span></div>
                    <div className="unit"><strong key={`m-${left.minutes}`}>{pad(left.minutes)}</strong><span>Min</span></div>
                    <div className="unit"><strong key={`s-${left.seconds}`}>{pad(left.seconds)}</strong><span>Sec</span></div>
                  </div>
                </div>
              )}
            </button>
          )}
          {phase === "browse" && page === 3 && (
            <a
              className="map-hit"
              href="https://www.google.com/maps/search/?api=1&query=Ramnagar+Wedding+Hall+Bihar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Ramnagar Wedding Hall, Bihar on Google Maps"
              onClick={(event) => event.stopPropagation()}
            />
          )}
        </div>
      </main>

      <p className="hint">{hint}</p>
      <p className="credit">Music: Touching Moments Four — Kevin MacLeod, incompetech.com, CC BY 3.0</p>
    </div>
  );
}
