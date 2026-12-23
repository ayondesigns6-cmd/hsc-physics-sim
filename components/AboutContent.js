"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";

export default function AboutContent() {
  const { lang } = useLanguage();
  const bn = lang === "bn";

  return (
    <>
      <nav className="breadcrumb">
        <Link href="/">{bn ? "হোম" : "Home"}</Link>
        {" › "}
        {bn ? "পরিচিতি" : "About"}
      </nav>
      <h1 className="section-title" style={{ marginTop: 4 }}>
        {bn ? "Physimul পরিচিতি" : "About Physimul"}
      </h1>
      <div className="sim-explain" style={{ marginTop: 16 }}>
        {bn ? (
          <>
            <p>
              <b>Physimul</b> তৈরি করার পেছনে খুব সহজ একটি কারণ আছে: অনেক HSC
              শিক্ষার্থীই শুধু পাঠ্যবই আর সূত্র পড়ে পদার্থবিজ্ঞান সত্যিকার অর্থে
              অনুভব করতে পারে না। একটি সিস্টেম আসলে কীভাবে কাজ করে—কোণ, বেগ বা
              রোধ বদলালে কী ঘটে—তা নিজের চোখে না দেখলে ধারণাটা অসম্পূর্ণ থেকে যায়।
            </p>
            <p>
              এখানে পদার্থবিজ্ঞান ১ম ও ২য় পত্রের প্রতিটি অধ্যায়কে স্লাইডার, লাইভ
              অ্যানিমেশন আর স্পষ্ট সূত্রসহ সাজানো হয়েছে, যাতে শিক্ষার্থীরা নিজে
              পরীক্ষা করে বিষয়টি বুঝতে পারে।
            </p>
            <p style={{ marginBottom: 0 }}>
              <b>Physimul সম্পূর্ণ বিনামূল্যে</b>—কোনো সাবস্ক্রিপশন নেই, কোনো পেওয়াল
              নেই, কোনো বিজ্ঞাপন নেই, আর কোনো লগইনও লাগে না। এটি তৈরি করা হয়েছে
              শুধুই শিক্ষার্থীদের চোখে দেখে পদার্থবিজ্ঞান শেখাকে সহজ করতে।
            </p>
          </>
        ) : (
          <>
            <p>
              I built <b>Physimul</b> for a simple reason: many HSC students
              struggle to truly understand physics from textbooks and equations
              alone without seeing how a system actually behaves. When you cannot
              watch what happens as an angle, speed, or resistance changes, the
              formula stays abstract.
            </p>
            <p>
              Here, chapters from Physics 1st and 2nd paper are brought to life
              with sliders, real-time Canvas animations, and rendered equations so
              you can test ideas yourself and build real intuition.
            </p>
            <p style={{ marginBottom: 0 }}>
              <b>Physimul is completely free</b>—no subscriptions, no paywalls,
              no ads, and no login required. It is built purely to help students
              learn physics visually.
            </p>
          </>
        )}
      </div>
    </>
  );
}
