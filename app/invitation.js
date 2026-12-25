"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addToCalendar } from "./calendar";
import { EVENTS, RSVP_WHATSAPP, VENUE, VENUE_PHOTOS, WEDDING_AT } from "./details";
import VenueMap from "./map";
import { EventIcon, Khatam, Shapes } from "./motifs";
import Petals, { petalBurst } from "./petals";
import ScratchDate from "./scratch";
import { goFullscreen } from "./fullscreen";
import Tabs from "./tabs";
import { AYAH, BISMILLAH } from "./verses";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Arch({ time }) {
  return (
    <div className={`arch arch-${time}`} aria-hidden="true">
      <i className="arch-foot" />
      <i className="arch-head" />
    </div>
  );
}

function Roses({ at }) {
  // The wrapper is mirrored into its corner; only the picture inside is animated.
  return (
    <span className={`roses ${at}`} aria-hidden="true">
      <img src="/scene/roses-corner.webp" alt="" />
    </span>
  );
}

// Arabic is drawn from outlines (Amiri Quran, shaped by HarfBuzz): Safari's engine
// shifted some words off the line with live text, which is not acceptable for Quran.
function Arabic({ src, text, className = "" }) {
  return <img className={`arabic ${className}`} src={src} alt={text} lang="ar" />;
}

function Countdown() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = now === null ? null : Math.floor((Date.parse(WEDDING_AT) - now) / 1000);
  if (left !== null && left <= 0) return <p className="begun">The celebrations have begun</p>;

  const units = [
    ["days", 86400, Infinity],
    ["hours", 3600, 24],
    ["minutes", 60, 60],
    ["seconds", 1, 60]
  ];
  return (
    <div className="countdown" role="timer" aria-live="off">
      {units.map(([name, size, wrap]) => {
        const value = left === null ? "–" : String(Math.floor(left / size) % wrap).padStart(2, "0");
        return (
          <div key={name}>
            <b>
              <span key={value}>{value}</span>
            </b>
            <small>{name}</small>
          </div>
        );
      })}
    </div>
  );
}

function shareLink() {
  const text = `Assalamu Alaikum! You are invited to the Nikah of Gafrujama & Sanjeeda. Open the invitation: ${location.origin}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export default function Invitation() {
  const root = useRef(null);
  const gate = useRef(null);
  const audio = useRef(null);
  const opening = useRef(false);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [guest, setGuest] = useState("");

  useEffect(() => {
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    setGuest((new URLSearchParams(location.search).get("to") || "").trim().slice(0, 40));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", !open);
  }, [open]);

  // Scroll story
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const still = calm();
    const ctx = gsap.context(() => {
      const fly = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".fly", start: "top top", end: "bottom bottom", scrub: still ? true : 0.6 }
      });
      if (!still) {
        fly
          .to(".fly .arch", { scale: 2.7, duration: 7, ease: "power1.in" }, 0)
          .to(".fly .plate", { scale: 1.16, duration: 10 }, 0)
          .to(".names", { yPercent: -28, scale: 0.86, duration: 3.4 }, 0)
          .from(".welcome", { y: 70, duration: 3 }, 3.8);
      }
      fly
        .to(".fly .arch", { autoAlpha: 0, duration: 2 }, 5)
        .to(".names, .cue, .hero-bismillah", { autoAlpha: 0, duration: 2 }, 1.6)
        .from(".welcome", { autoAlpha: 0, duration: 2.4 }, 3.8)
        .to({}, { duration: 1 }, 9);

      gsap.utils.toArray(".rise").forEach((el) =>
        gsap.from(el, {
          autoAlpha: 0,
          y: still ? 0 : 44,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" }
        })
      );
      if (still) return;

      gsap.utils.toArray(".roses").forEach((el) =>
        gsap.from(el.firstChild, {
          xPercent: -45,
          yPercent: -45,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.8 }
        })
      );
      gsap.from(".m-route", {
        strokeDashoffset: 1,
        duration: 1.6,
        delay: 0.4,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ".map", start: "top 65%" }
      });
      gsap.from(".m-pin", {
        y: -260,
        autoAlpha: 0,
        duration: 0.9,
        delay: 1.8,
        ease: "bounce.out",
        scrollTrigger: { trigger: ".map", start: "top 65%" }
      });
      const cards = gsap.utils.toArray(".event");
      cards.forEach((card, i) => {
        gsap.from(card.querySelectorAll(".khatam path:not(.fill)"), {
          strokeDashoffset: 1,
          duration: 1.1,
          stagger: { amount: 0.7 },
          ease: "power2.inOut",
          scrollTrigger: { trigger: card, start: "top 60%" }
        });
        if (cards[i + 1] && innerHeight >= 560) {
          gsap.to(card.querySelector(".event-in"), {
            scale: 0.9,
            autoAlpha: 0.25,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true }
          });
        }
      });
      gsap.from(".venue-art > div", {
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: ".venue-art", start: "top bottom", end: "center center", scrub: 0.8 }
      });
      gsap.from(".night .arch", {
        scale: 1.5,
        ease: "none",
        scrollTrigger: { trigger: ".night", start: "top bottom", end: "top top", scrub: 0.6 }
      });
      gsap.from(".night .plate", {
        scale: 1.14,
        ease: "none",
        scrollTrigger: { trigger: ".night", start: "top bottom", end: "top top", scrub: 0.6 }
      });
    }, root);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  function play() {
    const el = audio.current;
    el.volume = 0.5;
    el.play().catch(() => setPlaying(false));
  }

  function breakSeal() {
    if (opening.current) return;
    opening.current = true;
    goFullscreen();
    play();
    const finish = () => {
      scrollTo(0, 0);
      setOpen(true);
      ScrollTrigger.refresh();
      root.current.querySelector("main").focus({ preventScroll: true });
    };
    const q = gsap.utils.selector(gate.current);
    if (calm()) {
      gsap.to(gate.current, { autoAlpha: 0, duration: 0.4, onComplete: finish });
      return;
    }
    navigator.vibrate?.(20);
    const wipe = { clipPath: "inset(-30% 100% -30% -10%)" };
    gsap
      .timeline({ onComplete: finish })
      .to(q(".gate-copy"), { autoAlpha: 0, duration: 0.3 }, 0)
      .to(q(".seal"), { scale: 0.93, duration: 0.14, yoyo: true, repeat: 1 }, 0)
      .add(() => petalBurst(q(".seal")[0]), 0.28)
      .to(q(".seal b"), { autoAlpha: 0, duration: 0.35 }, 0.28)
      .set(q(".letter"), { opacity: 1 }, 1.2)
      .to(q(".seal-l"), { x: "-46%", y: "70%", rotation: -38, autoAlpha: 0, duration: 0.95, ease: "power2.in" }, 0.28)
      .to(q(".seal-r"), { x: "46%", y: "78%", rotation: 34, autoAlpha: 0, duration: 0.95, ease: "power2.in" }, 0.28)
      .to(q(".flap"), { rotationX: 90, duration: 0.5, ease: "power2.in" }, 0.75)
      .set(q(".flap-back"), { opacity: 1 }, 1.25)
      .set(q(".flap"), { zIndex: 1 }, 1.25)
      .to(q(".flap"), { rotationX: 180, duration: 0.55, ease: "power2.out" }, 1.25)
      .to(q(".letter"), { yPercent: -66, duration: 1.15, ease: "power3.inOut" }, 1.45)
      .to(q(".gate-box"), { scale: 1.9, duration: 1.5, ease: "power2.in" }, 2.55)
      .to(gate.current, { autoAlpha: 0, duration: 0.75, ease: "power1.in" }, 3.3)
      .fromTo(".names .script", wipe, { clipPath: "inset(-30% -10% -30% -10%)", duration: 1.5, stagger: 0.55, ease: "power2.inOut" }, 3.5)
      .from(".names .and, .names .lead, .hero-bismillah", { opacity: 0, duration: 1 }, 4.2);
  }

  function sealAgain() {
    scrollTo(0, 0);
    opening.current = false;
    gsap.set([gate.current, ...gate.current.querySelectorAll("*")], { clearProps: "all" });
    setOpen(false);
  }

  // Cards are sticky, so a tabbed-to button can sit under the next card: bring its card to the top.
  function uncover(e, index) {
    if (!e.target.matches(":focus-visible")) return;
    const card = e.target.closest(".event");
    scrollTo(0, card.parentElement.offsetTop + index * card.offsetHeight);
  }

  function toggleMusic() {
    if (audio.current.paused) play();
    else audio.current.pause();
  }

  const rsvp =
    RSVP_WHATSAPP &&
    `https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(
      `Assalamu Alaikum! ${guest ? `This is ${guest}. ` : ""}We would love to attend the Nikah of Gafrujama & Sanjeeda. Number of guests: `
    )}`;

  return (
    <div ref={root}>
      <Shapes />
      <audio
        ref={audio}
        src="/music/wedding.mp3"
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <div className="gate" ref={gate} inert={open}>
        <div className="gate-back" />
        <div className="gate-box">
          <img className="gate-scene" src="/scene/envelope-scene.webp" alt="" fetchPriority="high" />
          <div className="letter">
            <div>
              <img src="/scene/bismillah.svg" alt="" />
              <small>The Nikah of</small>
              <span>Gafrujama</span>
              <i>&amp;</i>
              <span>Sanjeeda</span>
            </div>
          </div>
          <img className="pocket" src="/scene/pocket.webp" alt="" />
          <div className="flap">
            <img src="/scene/flap.webp" alt="" />
            <div className="flap-back" />
          </div>
          <div className="seal">
            <b />
            <i className="seal-l" />
            <i className="seal-r" />
          </div>
        </div>
        <button type="button" className="gate-button" onClick={breakSeal}>
          <span className="gate-copy">
            <span className="for">Assalamu Alaikum</span>
            {guest && <span className="to">{guest}</span>}
            <span className="tap">Break the seal to open</span>
          </span>
        </button>
      </div>

      <button
        type="button"
        className={`music${playing ? " on" : ""}`}
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <i />
        <i />
        <i />
        <i />
      </button>

      <main tabIndex={-1} inert={!open}>
        <section className="fly" data-tab="fly">
          <div className="pin">
            <img className="plate" src="/scene/palace-dusk.webp" alt="" />
            <div className="haze" />
            <Arabic className="hero-bismillah" src="/scene/bismillah.svg" text={BISMILLAH} />
            <h1 className="names">
              <span className="lead">The Nikah of</span>
              <span className="script">Gafrujama</span>
              <span className="and">&amp;</span>
              <span className="script">Sanjeeda</span>
            </h1>
            <div className="welcome">
              <p>By the grace of Allah, and together with their families, they invite you to their Nikah</p>
              <em>Your presence and your duas will mean the world to us</em>
            </div>
            <Arch time="dusk" />
            <span className="cue" aria-hidden="true">
              Scroll to step inside
            </span>
          </div>
        </section>

        <section className="ayah" data-tab="ayah">
          <div className="mihrab">
            <div>
              <svg className="crescent" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M63 12A40 40 0 1 0 88 66A33 33 0 1 1 63 12Z" />
                <path d="M74 30l3.600 8.600 9.300.7-7.100 6 2.300 9-8.100-4.900-7.900 4.900 2.200-9-7.200-6 9.300-.7z" />
              </svg>
              <Arabic className="rise" src="/scene/ayah.svg" text={AYAH} />
              <p className="rise meaning">
                And among His signs is that He created for you spouses from among yourselves, so that you may find
                tranquillity in them, and He placed between you love and mercy. Surely in this are signs for people who
                reflect.
              </p>
              <p className="rise source">Surah Ar-Rum, 30:21</p>
            </div>
          </div>
          <Roses at="bl" />
          <Roses at="br" />
        </section>

        <section className="paper when" data-tab="when">
          <Roses at="tl" />
          <Roses at="tr" />
          <h2 className="rise">Save the date</h2>
          <ScratchDate />
          <Countdown />
        </section>

        <section className="events" data-tab="events" aria-label="Wedding events">
          {EVENTS.map((event, index) => (
            <article key={event.id} className={`event ${event.id}`}>
              <div className="event-in">
                <div className="emblem">
                  <Khatam />
                  <EventIcon id={event.id} />
                </div>
                <div className="event-text">
                  <h2>{event.name}</h2>
                  <p className="also">{event.also}</p>
                  <p className="event-date">
                    {event.day}, {event.date}
                  </p>
                  <p>{event.time}</p>
                  <button
                    type="button"
                    className="outline"
                    onFocus={(e) => uncover(e, index)}
                    onClick={() => addToCalendar(event)}
                  >
                    Add to calendar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="paper venue" data-tab="venue">
          <h2 className="rise">Where we celebrate</h2>
          <div className="venue-art">
            <div role="img" aria-label="Function Garden at night, its lawn and building lit with lights">
              {VENUE_PHOTOS.map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </div>
          </div>
          <div className="rise venue-text">
            <p>With love, we will be waiting for you at</p>
            <p className="place">{VENUE.name}</p>
            <p>{VENUE.address}</p>
          </div>
          <a className="rise map" href={VENUE.map} target="_blank" rel="noopener noreferrer">
            <img className="swag" src="/scene/roses-swag.webp" alt="" />
            <span className="map-view">
              <VenueMap />
            </span>
            <span className="solid">Open in Google Maps</span>
          </a>
          <p className="osm">
            Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
          </p>
          <Roses at="bl" />
          <Roses at="br" />
        </section>

        <section className="night" data-tab="night">
          <img className="plate" src="/scene/palace-night.webp" alt="" />
          <Arch time="night" />
          <div className="thanks">
            <h2>JazakAllah</h2>
            <p>Your presence and your duas will make our special day complete</p>
            {rsvp && (
              <a className="solid" href={rsvp} target="_blank" rel="noopener noreferrer">
                RSVP on WhatsApp
              </a>
            )}
            <button
              type="button"
              className={rsvp ? "outline" : "solid"}
              onClick={() => window.open(shareLink(), "_blank", "noopener")}
            >
              Share on WhatsApp
            </button>
            <button type="button" className="text-button" onClick={sealAgain}>
              Open it again
            </button>
          </div>
          <p className="credit">
            Music: Touching Moments Four, Kevin MacLeod (incompetech.com),{" "}
            <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
          </p>
        </section>
      </main>
      <Tabs show={open} />
      <Petals />
    </div>
  );
}
