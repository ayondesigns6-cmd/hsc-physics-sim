"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const STORAGE_KEY = "physimul_intro_seen";

export default function IntroSplash() {
  // "hidden" (SSR / already seen / done) | "playing" | "exiting"
  const [phase, setPhase] = useState("hidden");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access errors (private browsing, etc.)
    }

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      return;
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}

    setPhase("playing");

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 1450);

    const doneTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 1950);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        setPhase("exiting");
        window.setTimeout(() => setPhase("hidden"), 250);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (phase === "hidden") return null;

  const skip = () => {
    if (phase === "exiting") return;
    setPhase("exiting");
    window.setTimeout(() => setPhase("hidden"), 220);
  };

  return (
    <div
      className={`intro-splash ${phase === "exiting" ? "is-exiting" : ""}`}
      onClick={skip}
      role="presentation"
      aria-hidden="true"
    >
      <div className="intro-lockup">
        <div className="intro-logo-wrap">
          <Logo size={54} />
        </div>
        <span className="intro-wordmark">
          Phys
          <span className="intro-i">
            {"\u0131"}
            <span className="intro-dot" />
          </span>
          mul
        </span>
      </div>
    </div>
  );
}
