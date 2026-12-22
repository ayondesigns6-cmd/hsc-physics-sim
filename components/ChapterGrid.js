"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import ChapterThumb from "./ChapterThumb";

// Renders a grid of chapter cards for a paper. Each card links to that
// chapter's simulation list at `${basePath}/ch/${chapter.slug}`. Chapter names
// and blurbs are shown in the site language chosen from the navbar toggle.
const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

export default function ChapterGrid({ basePath, chapters }) {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const paper = basePath.includes("second") ? "second" : "first";

  return (
    <div className={`grid-3 paper-${paper}`}>
      {chapters.map((c) => (
        <Link key={c.slug} href={`${basePath}/ch/${c.slug}`} className="card card-thumb">
          <ChapterThumb slug={c.slug} paper={paper} />
          <div className="card-body">
            <div className="chapter">
              {bn ? `অধ্যায় ${bnNum(c.num)}` : `Chapter ${c.num}`}
            </div>
            <h3>{bn && c.name_bn ? c.name_bn : c.name}</h3>
            <p>{bn && c.blurb_bn ? c.blurb_bn : c.blurb}</p>
            <span className="badge">
              {bn
                ? `${bnNum(c.sims.length)}টি সিমুলেশন`
                : `${c.sims.length} simulation${c.sims.length > 1 ? "s" : ""}`}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
