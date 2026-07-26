"use client";

import React, { useState } from "react";

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  {
    q: "Who is AI cofounder for?",
    a: "AI cofounder is designed for early-stage founders, solo creators, indie hackers, product consultants, and product managers. If you want to validate a startup concept, do quick market research, write actionable backlogs, and map out features without losing weeks to research spreadsheets, this is for you."
  },
  {
    q: "Is AI cofounder free to use?",
    a: "Yes, we offer a robust free tier where you can validate your first business idea, run baseline social media audits, and structure a custom product backlog on the visual canvas. You can upgrade to a premium paid tier to get unlimited parallel agent crawls, advanced cited reports, and priority custom model configurations."
  },
  {
    q: "How does the social research feature work?",
    a: "Instead of you spending hours browsing through forums, AI cofounder runs concurrent search queries on public forums, Reddit, Product Hunt, and niche tech communities. It looks for user frustration, competitor gaps, and underserved product keywords, consolidating citations directly into your market report."
  },
  {
    q: "How is my proprietary data secured?",
    a: "Data privacy is our priority. Turning on 'Privacy Mode' triggers local client-side hashing. Your text description, canvases, and backlog priorities are fully encrypted using industry-standard AES-256 before leaving your browser, making sure your proprietary concepts remain completely confidential."
  },
  {
    q: "Do I need technical skills or coding background?",
    a: "Not at all. AI cofounder translates business suggestions into actionable roadmap structures. It helps you design feature backlogs, write technical requirements, and define pricing plans. When you're ready, it outputs structured specs that you can directly feed to developers or visual builders."
  }
];

export default function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="mb-28 lg:mb-60 max-w-4xl mx-auto px-6 relative z-25">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-charcoal-500 tracking-tight">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-sm lg:text-base font-semibold text-charcoal-350">
          Everything you need to know about AI cofounder.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-ivory-50 border border-ivory-300 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
            >
              {/* Question Trigger Button */}
              <button
                onClick={() => toggle(idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-extrabold text-charcoal-500 hover:text-copper-500 transition-colors cursor-pointer select-none"
              >
                <span className="text-sm md:text-base tracking-tight">{faq.q}</span>
                <span className={`text-xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45 text-copper-500" : "text-charcoal-350"}`}>
                  ＋
                </span>
              </button>

              {/* Smoothly Collapsing Answer Panel */}
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-[300px] border-t border-ivory-300/60" : "max-h-0"
                }`}
                style={{ overflow: "hidden" }}
              >
                <div className="p-6 text-xs md:text-sm font-semibold text-charcoal-450 leading-relaxed bg-white/40">
                  {faq.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
