"use client";

import { useState } from "react";
import Link from "next/link";
import TopicGrid from "../components/TopicGrid";
import ChapterGrid from "../components/ChapterGrid";
import HeroCanvas from "../components/HeroCanvas";
import { firstPaper, secondPaper } from "../data/topics";
import { useLanguage } from "../components/LanguageContext";

const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

export default function Home() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [activePaper, setActivePaper] = useState("first");

  const isFirst = activePaper === "first";
  const paper = isFirst ? firstPaper : secondPaper;

  const pick = (p, slugs) =>
    p.chapters
      .flatMap((c) => c.sims)
      .filter((s) => slugs.includes(s.slug))
      .map((s) => ({ ...s, ready: true, chapter: "" }));

  const featured = isFirst
    ? pick(firstPaper, ["projectile-motion", "orbits", "waves"])
    : pick(secondPaper, ["ohms-law", "lens", "hubble-law"]);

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
              {bn ? "সিমুলেশন দেখো" : "Explore simulations"}
            </a>
            <Link
              href={paper.path}
              className="hero-link"
            >
              {bn
                ? `${paper.label_bn} সূচিপত্র →`
                : `Browse ${paper.label} →`}
            </Link>
          </div>
          <div className="hero-meta">
            <span>
              {bn
                ? `${num(totalChapters)}টি অধ্যায়`
                : `${totalChapters} chapters`}
            </span>
            <span className="hero-dot" aria-hidden="true">·</span>
            <span>
              {bn
                ? `${num(totalSims)}টি সিমুলেশন`
                : `${totalSims} simulations`}
            </span>
            <span className="hero-dot" aria-hidden="true">·</span>
            <span>{bn ? "EN ও বাংলা" : "EN & Bangla"}</span>
          </div>
        </div>
      </section>

      <section id="explorer" className="home-band home-band-white">
        <div className="explorer-header">
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>
              {bn ? "বিষয় নির্বাচন করো" : "Choose a paper"}
            </h2>
            <p className="section-sub" style={{ margin: "4px 0 0" }}>
              {bn
                ? `${num(paper.chapters.length)}টি অধ্যায় · ${num(countSims(paper))}টি সিমুলেশন`
                : `${paper.chapters.length} chapters · ${countSims(paper)} simulations`}
            </p>
          </div>

          <div className="paper-switch" role="tablist" aria-label={bn ? "পত্র নির্বাচন" : "Select paper"}>
            <button
              type="button"
              role="tab"
              aria-selected={isFirst}
              className={`paper-switch-btn ${isFirst ? "active-first" : ""}`}
              onClick={() => setActivePaper("first")}
            >
              {bn ? "১ম পত্র" : "1st Paper"}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isFirst}
              className={`paper-switch-btn ${!isFirst ? "active-second" : ""}`}
              onClick={() => setActivePaper("second")}
            >
              {bn ? "২য় পত্র" : "2nd Paper"}
            </button>
          </div>
        </div>

        <div className="explorer-block">
          <div className="explorer-subhead">
            <h3>{bn ? "জনপ্রিয় সিমুলেশন" : "Popular simulations"}</h3>
            <Link href={paper.path} className="explorer-all-link">
              {bn ? "সব অধ্যায় →" : "All chapters →"}
            </Link>
          </div>
          <TopicGrid basePath={paper.path} topics={featured} showThumbs />
        </div>
      </section>

      <section className="home-band home-band-slate">
        <div className="explorer-subhead" style={{ marginBottom: 18 }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>
              {bn ? `${paper.label_bn} — অধ্যায়সমূহ` : `${paper.label} chapters`}
            </h2>
            <p className="section-sub" style={{ margin: "4px 0 0" }}>
              {bn
                ? "একটি অধ্যায় বেছে নিয়ে তার সিমুলেশনগুলো খুলো।"
                : "Select a chapter to open its interactive simulations."}
            </p>
          </div>
        </div>
        <ChapterGrid basePath={paper.path} chapters={paper.chapters} />
      </section>
    </>
  );
}
