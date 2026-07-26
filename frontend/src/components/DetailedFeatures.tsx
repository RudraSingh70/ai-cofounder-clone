"use client";

import React from "react";

interface FeatureItem {
  title: string;
  desc: string;
}

interface Column {
  header: string;
  icon: string;
  items: FeatureItem[];
}

const COLUMNS: Column[] = [
  {
    header: "Brainstorm ideas",
    icon: "💡",
    items: [
      {
        title: "Real problems",
        desc: "Brainstorm based on structural trends and underserved niches, not generic templates."
      },
      {
        title: "Competitor Evidence",
        desc: "Examine active business directories and competitive offerings automatically."
      },
      {
        title: "Guided workflows",
        desc: "Answer easy, open-ended conversational questions designed by accelerators."
      }
    ]
  },
  {
    header: "Ultraplan",
    icon: "🗺️",
    items: [
      {
        title: "Blocker mitigation",
        desc: "Identify potential market, technical, or regulatory hurdles before coding."
      },
      {
        title: "Actionable Milestones",
        desc: "Break down validation, MVP features, and marketing channels into daily lists."
      },
      {
        title: "Adaptive outlines",
        desc: "Watch your visual canvas organize itself based on your answers and critiques."
      }
    ]
  },
  {
    header: "Parallel Research",
    icon: "🔬",
    items: [
      {
        title: "Parallel agents",
        desc: "Spawn concurrent web crawlers querying social threads, product reviews, and forums."
      },
      {
        title: "Cited report indexes",
        desc: "Every data point in your market analysis report is accompanied by a direct link."
      },
      {
        title: "Comprehensive coverage",
        desc: "Scan Reddit, Product Hunt, X (Twitter), and indie forums in under 5 minutes."
      }
    ]
  }
];

export default function DetailedFeatures() {
  return (
    <section className="mb-28 lg:mb-60 max-w-6xl mx-auto px-6 relative z-25">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-charcoal-500 tracking-tight">
          How it works
        </h2>
        <p className="mt-3 text-base lg:text-lg font-medium text-charcoal-350 max-w-lg mx-auto">
          A modern business framework built into lightweight concurrent AI modules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {COLUMNS.map((col, idx) => (
          <div
            key={idx}
            className="bg-ivory-50 border border-ivory-300 rounded-3xl p-6 lg:p-8 shadow-md flex flex-col space-y-6"
          >
            {/* Column Header */}
            <div className="flex items-center gap-3 border-b border-ivory-300 pb-4">
              <span className="text-2xl">{col.icon}</span>
              <h3 className="text-lg font-extrabold text-charcoal-500 tracking-tight">{col.header}</h3>
            </div>

            {/* Column Items */}
            <div className="space-y-6 flex-1">
              {col.items.map((item, itemIdx) => (
                <div key={itemIdx} className="space-y-1.5 text-left">
                  <h4 className="text-sm font-extrabold text-charcoal-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-copper-500" />
                    {item.title}
                  </h4>
                  <p className="text-xs text-charcoal-350 leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative center highlight quote */}
      <div className="mt-20 max-w-3xl mx-auto text-center border-t border-b border-ivory-300 py-10 px-4">
        <p className="text-lg lg:text-xl font-bold italic text-charcoal-450 leading-relaxed">
          \"5 stars doesn't do justice. In less than 2 hours we pivot-validated our landing page copy, leading directly to our first 24 premium subscriptions.\"
        </p>
        <span className="text-xs uppercase font-extrabold text-copper-500 block mt-4 tracking-widest">
          — Filipe Prado, Founder of Aillustra
        </span>
      </div>
    </section>
  );
}
