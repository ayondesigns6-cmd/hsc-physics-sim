"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ChapterExplorer from "../components/ChapterExplorer";
import HeroCanvas from "../components/HeroCanvas";
import { firstPaper, secondPaper } from "../data/topics";
import { useLanguage } from "../components/LanguageContext";

const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

export default function Home() {
  const { lang } = useLanguage();
  const bn = lang === "bn";

  const [activePaper, setActivePaper] = useState("first");
  const [activeSlug, setActiveSlug] = useState(firstPaper.chapters[0].slug);

  // Restore paper & chapter from URL query params on mount / Back navigation
  // (using window.location so `/` stays cleanly statically prerendered).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pParam = params.get("paper");
    const chParam = params.get("ch");

    const nextPaper = pParam === "2" ? "second" : "first";
    const paperObj = nextPaper === "second" ? secondPaper : firstPaper;
    const validCh = paperObj.chapters.find((c) => c.slug === chParam);

    setActivePaper(nextPaper);
    setActiveSlug(validCh ? validCh.slug : paperObj.chapters[0].slug);
  }, []);

  const syncUrl = (paperKey, chSlug) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    params.set("paper", paperKey === "second" ? "2" : "1");
    params.set("ch", chSlug);
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  };

  const handleSelectPaper = (paperKey) => {
    const paperObj = paperKey === "second" ? secondPaper : firstPaper;
    const firstSlug = paperObj.chapters[0].slug;
    setActivePaper(paperKey);
    setActiveSlug(firstSlug);
    syncUrl(paperKey, firstSlug);
  };

  const handleSelectChapter = (chSlug) => {
    setActiveSlug(chSlug);
    syncUrl(activePaper, chSlug);
  };

  const isFirst = activePaper === "first";
  const paper = isFirst ? firstPaper : secondPaper;
  const countSims = (p) => p.chapters.reduce((n, c) => n + c.sims.length, 0);
  const num = (n) => (bn ? bnNum(n) : n);
  const totalChapters = firstPaper.chapters.length + secondPaper.chapters.length;
  const totalSims = countSims(firstPaper) + countSims(secondPaper);

  return (
    <>
      <section className="hero">
        <HeroCanvas />
        <div className="hero-content">
          <div className="hero-eyebrow">
            {bn ? "বাংলাদেশের HSC শিক্ষার্থীদের জন্য" : "For Bangladesh HSC students"}
          </div>
          <h1>
            {bn
              ? "খেলার ছলে পদার্থবিজ্ঞান শেখো"
              : "See every equation move before your eyes"}
          </h1>
          <p>
            {bn
              ? `এনসিটিবি সিলেবাসের ${num(totalChapters)}টি অধ্যায় জুড়ে ${num(totalSims)}টি ইন্টারেক্টিভ সিমুলেশন। স্লাইডার পরিবর্তন করো, লাইভ অ্যানিমেশন দেখো, আর সূত্রগুলোর প্রকৃত অর্থ অনুধাবন করো।`
              : `${totalSims} interactive simulations across all ${totalChapters} NCTB chapters. Adjust sliders, observe real-time motion, and build intuition directly from the equations.`}
          </p>
          <div className="hero-actions">
            <a
              href="#explorer"
              className={`hero-cta ${isFirst ? "cta-first" : "cta-second"}`}
            >
              {bn ? "অধ্যায়গুলো দেখো" : "Explore chapters"}
            </a>
            <Link href={paper.path} className="hero-link">
              {bn ? `${paper.label_bn} সূচিপত্র →` : `Browse ${paper.label} →`}
            </Link>
          </div>
        </div>
      </section>

      {/* Distinct, slim horizontal Paper Switcher band */}
      <div id="explorer" className="paper-switcher-band">
        <div
          className="paper-switcher-tabs"
          role="tablist"
          aria-label={bn ? "পত্র নির্বাচন" : "Select paper"}
        >
          <button
            type="button"
            role="tab"
            aria-selected={isFirst}
            className={`paper-tab ${isFirst ? "active-first" : ""}`}
            onClick={() => handleSelectPaper("first")}
          >
            <span className="paper-tab-label">{bn ? "১ম পত্র" : "1st Paper"}</span>
            <span className="paper-tab-meta">
              {bn
                ? `${num(firstPaper.chapters.length)} অধ্যায় · ${num(countSims(firstPaper))} সিম`
                : `${firstPaper.chapters.length} ch · ${countSims(firstPaper)} sims`}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isFirst}
            className={`paper-tab ${!isFirst ? "active-second" : ""}`}
            onClick={() => handleSelectPaper("second")}
          >
            <span className="paper-tab-label">{bn ? "২য় পত্র" : "2nd Paper"}</span>
            <span className="paper-tab-meta">
              {bn
                ? `${num(secondPaper.chapters.length)} অধ্যায় · ${num(countSims(secondPaper))} সিম`
                : `${secondPaper.chapters.length} ch · ${countSims(secondPaper)} sims`}
            </span>
          </button>
        </div>

        <Link href={paper.path} className="paper-switcher-all">
          {bn ? "পূর্ণ পৃষ্ঠা →" : "Full index →"}
        </Link>
      </div>

      {/* Fast Master-Detail Chapter Explorer (default) + Grid toggle + bilingual search */}
      <ChapterExplorer
        activePaper={activePaper}
        activeSlug={activeSlug}
        onSelectChapter={handleSelectChapter}
      />
    </>
  );
}
