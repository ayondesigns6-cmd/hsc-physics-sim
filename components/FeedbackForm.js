"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

const FORMSUBMIT_URL = "https://formsubmit.co/ajax/ayondesigns6@gmail.com";

export default function FeedbackForm() {
  const { lang } = useLanguage();
  const bn = lang === "bn";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: "New Physimul Feedback",
          _captcha: "false",
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg(
        bn
          ? "বার্তা পাঠানো যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
          : "Could not send your message. Please check your connection and try again."
      );
    }
  }

  return (
    <div className="feedback-wrap">
      <nav className="breadcrumb">
        {bn ? "হোম › মতামত" : "Home › Feedback"}
      </nav>
      <h1 className="section-title" style={{ marginTop: 4 }}>
        {bn ? "মতামত ও পরামর্শ" : "Feedback"}
      </h1>
      <p className="section-sub">
        {bn
          ? "কোনো বাগ খুঁজে পেয়েছেন, নতুন সিমুলেশনের অনুরোধ আছে, বা কোনো পরামর্শ দিতে চান? নিচে লিখুন।"
          : "Found a bug, want a new simulation, or have a suggestion? Send us a note below."}
      </p>

      <div className="feedback-card">
        {status === "success" ? (
          <div className="feedback-status feedback-success" role="status">
            <strong>
              {bn
                ? "বার্তা পাঠানো হয়েছে! আপনার মতামতের জন্য ধন্যবাদ।"
                : "Message sent! Thank you for your feedback."}
            </strong>
            <button
              type="button"
              className="btn"
              style={{ marginTop: 16, flex: "0 0 auto", width: "auto" }}
              onClick={() => setStatus("idle")}
            >
              {bn ? "আরেকটি বার্তা পাঠান" : "Send another message"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="feedback-form" noValidate={false}>
            <div className="field">
              <label htmlFor="fb-name">{bn ? "নাম" : "Name"}</label>
              <input
                id="fb-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={bn ? "আপনার নাম" : "Your name"}
                disabled={status === "submitting"}
              />
            </div>

            <div className="field">
              <label htmlFor="fb-email">{bn ? "ইমেইল" : "Email"}</label>
              <input
                id="fb-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={bn ? "you@example.com" : "you@example.com"}
                disabled={status === "submitting"}
              />
            </div>

            <div className="field">
              <label htmlFor="fb-message">{bn ? "বার্তা" : "Message"}</label>
              <textarea
                id="fb-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  bn
                    ? "আপনার মতামত, বাগ রিপোর্ট বা পরামর্শ লিখুন..."
                    : "Share your feedback, bug report, or suggestion..."
                }
                disabled={status === "submitting"}
              />
            </div>

            {status === "error" && (
              <div className="feedback-status feedback-error" role="alert">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="btn feedback-submit"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  {bn ? "পাঠানো হচ্ছে..." : "Sending..."}
                </>
              ) : bn ? (
                "বার্তা পাঠান"
              ) : (
                "Send feedback"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
