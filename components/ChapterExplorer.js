"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { firstPaper, secondPaper } from "../data/topics";
import { useLanguage } from "./LanguageContext";
import ChapterThumb from "./ChapterThumb";
import ChapterGrid from "./ChapterGrid";

const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

export default function ChapterExplorer({ activePaper, activeSlug, onSelectChapter }) {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [view, setView] = useState("explorer"); // "explorer" (default) | "grid"
  const [query, setQuery] = useState("");

  const isFirst = activePaper === "first";
  const paper = isFirst ? firstPaper : secondPaper;
  const paperKey = isFirst ? "first" : "second";
  const num = (n) => (bn ? bnNum(n) : n);
  const padNum = (n) => {
    const s = String(n).padStart(2, "0");
    return bn ? bnNum(s) : s;
  };

  const activeChapter =
    paper.chapters.find((c) => c.slug === activeSlug) || paper.chapters[0];

  // Bilingual cross-paper search — matches EN and BN regardless of display language.
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const allPapers = [
      { key: "first", data: firstPaper },
      { key: "second", data: secondPaper },
    ];

    const hits = [];
    for (const { key, data } of allPapers) {
      for (const ch of data.chapters) {
        const chText = [ch.name, ch.name_bn, ch.blurb, ch.blurb_bn]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const chMatch = chText.includes(q);

        const matchedSims = ch.sims.filter((sim) => {
          const simText = [sim.title, sim.title_bn, sim.blurb, sim.blurb_bn]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return simText.includes(q);
        });

        if (chMatch || matchedSims.length > 0) {
          hits.push({
            paperKey: key,
            paper: data,
            chapter: ch,
            sims: chMatch && matchedSims.length === 0 ? ch.sims : matchedSims,
          });
        }
      }
    }
    return hits;
  }, [query]);

  const hasQuery = query.trim().length > 0;

  return (
    <section className={`explorer-section paper-${paperKey}`}>
      {/* Toolbar: bilingual search + Explorer/Grid toggle */}
      <div className="explorer-toolbar">
        <div className="explorer-search-wrap">
          <svg
            className="explorer-search-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="explorer-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              bn
                ? "অধ্যায় বা সিমুলেশন খুঁজুন (EN / বাংলা)…"
                : "Search chapters or simulations (EN / বাংলা)…"
            }
            aria-label={bn ? "অধ্যায় বা সিমুলেশন খুঁজুন" : "Search chapters or simulations"}
          />
          {hasQuery && (
            <button
              type="button"
              className="explorer-search-clear"
              onClick={() => setQuery("")}
              aria-label={bn ? "মুছুন" : "Clear search"}
            >
              ×
            </button>
          )}
        </div>

        <div className="view-toggle" role="group" aria-label={bn ? "দৃশ্য পরিবর্তন" : "View mode"}>
          <button
            type="button"
            className={`view-toggle-btn ${view === "explorer" ? "active" : ""}`}
            onClick={() => setView("explorer")}
            aria-pressed={view === "explorer"}
          >
            {bn ? "এক্সপ্লোরার" : "Explorer"}
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${view === "grid" ? "active" : ""}`}
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
          >
            {bn ? "গ্রিড" : "Grid"}
          </button>
        </div>
      </div>

      {/* Live cross-paper search results */}
      {hasQuery ? (
        <div className="explorer-search-results">
          {searchResults.length === 0 ? (
            <div className="explorer-empty">
              {bn
                ? `"${query}"-এর সাথে মিলে এমন কোনো অধ্যায় বা সিমুলেশন পাওয়া যায়নি।`
                : `No chapters or simulations matched "${query}".`}
            </div>
          ) : (
            searchResults.map(({ paperKey: pk, paper: p, chapter: ch, sims }) => (
              <div key={`${pk}-${ch.slug}`} className={`search-group paper-${pk}`}>
                <div className="search-group-head">
                  <Link href={`${p.path}/ch/${ch.slug}`} className="search-group-title">
                    <span className="search-paper-tag">
                      {pk === "first"
                        ? bn ? "১ম পত্র" : "1st Paper"
                        : bn ? "২য় পত্র" : "2nd Paper"}
                    </span>
                    <span className="search-ch-num">
                      {bn ? `অধ্যায় ${num(ch.num)}` : `Ch ${ch.num}`}
                    </span>
                    <span>{bn && ch.name_bn ? ch.name_bn : ch.name}</span>
                  </Link>
                </div>
                <div className="sim-list">
                  {sims.map((sim) => (
                    <Link
                      key={sim.slug}
                      href={`${p.path}/${sim.slug}`}
                      className="sim-row"
                    >
                      <div className="sim-row-text">
                        <span className="sim-row-title">
                          {bn && sim.title_bn ? sim.title_bn : sim.title}
                        </span>
                        <span className="sim-row-blurb">
                          {bn && sim.blurb_bn ? sim.blurb_bn : sim.blurb}
                        </span>
                      </div>
                      <span className="sim-row-arrow" aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      ) : view === "grid" ? (
        <div className="explorer-grid-wrap">
          <ChapterGrid basePath={paper.path} chapters={paper.chapters} />
        </div>
      ) : (
        /* Master-Detail Chapter Explorer */
        <div className="explorer-shell">
          <nav
            className="explorer-rail"
            aria-label={bn ? `${paper.label_bn} অধ্যায় তালিকা` : `${paper.label} chapters`}
          >
            {paper.chapters.map((ch) => {
              const selected = ch.slug === activeChapter.slug;
              return (
                <button
                  key={ch.slug}
                  type="button"
                  onClick={() => onSelectChapter(ch.slug)}
                  className={`explorer-item ${selected ? "active" : ""}`}
                  aria-current={selected ? "true" : undefined}
                >
                  <span className="explorer-num">{padNum(ch.num)}</span>
                  <span className="explorer-name">
                    {bn && ch.name_bn ? ch.name_bn : ch.name}
                  </span>
                  <span className="explorer-count">{num(ch.sims.length)}</span>
                </button>
              );
            })}
          </nav>

          <div className="explorer-panel">
            <div className="explorer-panel-banner">
              <ChapterThumb slug={activeChapter.slug} paper={paperKey} compact />
            </div>
            <div className="explorer-panel-body">
              <div className="explorer-panel-head">
                <div>
                  <div className="explorer-panel-eyebrow">
                    {bn
                      ? `${paper.label_bn} · অধ্যায় ${num(activeChapter.num)}`
                      : `${paper.label} · Chapter ${activeChapter.num}`}
                  </div>
                  <h3>
                    {bn && activeChapter.name_bn
                      ? activeChapter.name_bn
                      : activeChapter.name}
                  </h3>
                  <p>
                    {bn && activeChapter.blurb_bn
                      ? activeChapter.blurb_bn
                      : activeChapter.blurb}
                  </p>
                </div>
                <Link
                  href={`${paper.path}/ch/${activeChapter.slug}`}
                  className="explorer-open-ch"
                >
                  {bn ? "অধ্যায় পৃষ্ঠা →" : "Chapter page →"}
                </Link>
              </div>

              <div className="sim-list">
                {activeChapter.sims.map((sim) => (
                  <Link
                    key={sim.slug}
                    href={`${paper.path}/${sim.slug}`}
                    className="sim-row"
                  >
                    <div className="sim-row-text">
                      <span className="sim-row-title">
                        {bn && sim.title_bn ? sim.title_bn : sim.title}
                      </span>
                      <span className="sim-row-blurb">
                        {bn && sim.blurb_bn ? sim.blurb_bn : sim.blurb}
                      </span>
                    </div>
                    <span className="sim-row-arrow" aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
