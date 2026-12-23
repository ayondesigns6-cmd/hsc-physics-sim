"use client";

import Link from "next/link";
import Logo from "./Logo";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand">
              <Logo size={24} />
              <span>Physimul</span>
            </Link>
            <p className="footer-desc">
              {bn
                ? "বাংলাদেশের HSC শিক্ষার্থীদের জন্য বিনামূল্যে ইন্টারেক্টিভ পদার্থবিজ্ঞান সিমুলেশন — ১ম ও ২য় পত্রের পূর্ণ অধ্যায়ভিত্তিক অনুশীলন।"
                : "Free interactive physics simulations for Bangladesh HSC students, organized across 1st and 2nd paper chapters."}
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{bn ? "দ্রুত লিংক" : "Quick links"}</h4>
            <ul className="footer-links">
              <li>
                <Link href="/first-paper">{bn ? "১ম পত্র" : "1st Paper"}</Link>
              </li>
              <li>
                <Link href="/second-paper">{bn ? "২য় পত্র" : "2nd Paper"}</Link>
              </li>
              <li>
                <Link href="/about">{bn ? "পরিচিতি" : "About"}</Link>
              </li>
              <li>
                <Link href="/feedback">{bn ? "মতামত" : "Feedback"}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">{bn ? "কমিউনিটি" : "Community"}</h4>
            <p className="footer-community">
              {bn ? "কমিউনিটি সহায়তা:" : "Supported by"}{" "}
              <a
                href="https://facebook.com/axiolab.official"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-ext-link"
              >
                Axiolab
              </a>
            </p>
            <p className="footer-community" style={{ marginTop: 6, fontSize: "0.82rem", opacity: 0.85 }}>
              {bn
                ? "নতুন আপডেট ও সিমুলেশনের জন্য যুক্ত থাকো।"
                : "Follow updates & new simulations."}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">© {year} Physimul</span>
          <div className="footer-dev">
            <span>Developed by </span>
            <a
              href="https://ishmamayon.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="dev-link"
            >
              Ishmam Ayon
              <svg
                className="external-icon"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
