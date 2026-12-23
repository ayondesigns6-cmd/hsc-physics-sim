"use client";

import { useState } from "react";
import Link from "next/link";
import { firstPaper, secondPaper } from "../data/topics";
import { useLanguage } from "./LanguageContext";

const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

// Compact quick-jump chapter switcher for chapter pages (always visible strip)
// and simulation pages (collapsed by default behind an "All chapters ▾" toggle).
export default function ChapterJumpBar({ paper, activeSlug, collapsible = false }) {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [open, setOpen] = useState(false);

  const isFirst = paper.path.includes("first");
  const paperKey = isFirst ? "first" : "second";
  const otherPaper = isFirst ? secondPaper : firstPaper;
  const num = (n) => (bn ? bnNum(n) : n);

  const strip = (
    <nav
      className={`chapter-jump-strip paper-${paperKey}`}
      aria-label={bn ? "অধ্যায় পরিবর্তন" : "Switch chapter"}
    >
      {paper.chapters.map((ch) => {
        const isActive = ch.slug === activeSlug;
        return (
          <Link
            key={ch.slug}
            href={`${paper.path}/ch/${ch.slug}`}
            className={`chapter-jump-pill ${isActive ? "active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => collapsible && setOpen(false)}
          >
            <span className="chapter-jump-num">{num(ch.num)}</span>
            <span>{bn && ch.name_bn ? ch.name_bn : ch.name}</span>
          </Link>
        );
      })}
      <Link
        href={otherPaper.path}
        className="chapter-jump-other"
        onClick={() => collapsible && setOpen(false)}
      >
        {isFirst
          ? bn ? "২য় পত্র →" : "2nd Paper →"
          : bn ? "১ম পত্র →" : "1st Paper →"}
      </Link>
    </nav>
  );

  if (!collapsible) {
    return <div className="chapter-jump-wrap">{strip}</div>;
  }

  return (
    <div className={`chapter-jump-collapsible paper-${paperKey}`}>
      <button
        type="button"
        className="chapter-jump-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{bn ? "সব অধ্যায়" : "All chapters"}</span>
        <span className="chapter-jump-caret" aria-hidden="true">
          {open ? "▴" : "▾"}
        </span>
      </button>
      {open && <div className="chapter-jump-drawer">{strip}</div>}
    </div>
  );
}
