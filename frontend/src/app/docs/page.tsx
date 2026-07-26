"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface DocSection {
  id: string;
  title: string;
  items: { id: string; title: string; content: React.ReactNode }[];
}

export default function DocsPage() {
  const [activeItem, setActiveItem] = useState("getting-started");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const DOCS: DocSection[] = [
    {
      id: "intro",
      title: "Introduction",
      items: [
        {
          id: "getting-started",
          title: "Getting Started",
          content: (
            <div className="space-y-6">
              <h2 className="text-2xl font-black tracking-tight text-charcoal-500">Getting Started with AI cofounder</h2>
              <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed">
                Welcome to AI cofounder. This guide helps you navigate the workspace interfaces and build out your very first product. Our platform is structured into concurrent verification pipelines designed to replace months of manual accelerator homework in a single evening.
              </p>
              
              <div className="bg-copper-500/10 border border-copper-500/20 p-5 rounded-2xl">
                <h4 className="font-extrabold text-copper-500 text-sm mb-1">💡 Key Goal</h4>
                <p className="text-xs text-charcoal-450 leading-relaxed font-semibold">
                  The primary goal is validation. Before writing logic systems, checkout components, or signing leases, you need concrete evidence that a repeating target customer group actually wants what you are building.
                </p>
              </div>

              <h3 className="text-lg font-extrabold text-charcoal-500 pt-4">Workspace Lifecycle</h3>
              <ol className="list-decimal list-inside space-y-3.5 text-xs md:text-sm text-charcoal-450 font-semibold leading-relaxed">
                <li>
                  <span className="font-extrabold text-charcoal-500">Brainstorm:</span> Enter a rough text draft or let our accelerator prompt library generate raw concepts based on trending underserved markets.
                </li>
                <li>
                  <span className="font-extrabold text-charcoal-500">Reality Check:</span> Our critical validation model reviews the concept, searching for direct blocker items, unit-economics hurdles, and distribution feasibility.
                </li>
                <li>
                  <span className="font-extrabold text-charcoal-500">Social Audit:</span> Concurrent web crawlers scan forums and social channels looking for conversations demonstrating organic demand or frustrations relating to your competitors.
                </li>
                <li>
                  <span className="font-extrabold text-charcoal-500">Canvas Mapping:</span> Populate key sections representing the Ideal Customer Profile (ICP), Value Proposition, Pricing, and features.
                </li>
              </ol>
            </div>
          )
        },
        {
          id: "core-philosophies",
          title: "Core Philosophies",
          content: (
            <div className="space-y-6">
              <h2 className="text-2xl font-black tracking-tight text-charcoal-500">Core Philosophies</h2>
              <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed">
                We believe that code is the easiest thing to waste. Thousands of engineers build beautiful databases and checkouts for ideas that nobody actually desires.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="p-5 bg-ivory-50 border border-ivory-300 rounded-2xl">
                  <span className="text-xl mb-2 block">🚫 No Placeholders</span>
                  <p className="text-xs text-charcoal-450 font-semibold leading-relaxed">
                    AI cofounder does not output generic praise. If an idea has critical logistical gaps, we show you cited reasons why it is currently unfeasible.
                  </p>
                </div>
                <div className="p-5 bg-ivory-50 border border-ivory-300 rounded-2xl">
                  <span className="text-xl mb-2 block">🔒 Client-Side Confidentiality</span>
                  <p className="text-xs text-charcoal-450 font-semibold leading-relaxed">
                    Your ideas are secure. When client-side privacy mode is active, data is encrypted locally prior to entering the pipeline clusters.
                  </p>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: "validation",
      title: "Validation Modules",
      items: [
        {
          id: "social-crawler",
          title: "Parallel Social Crawler",
          content: (
            <div className="space-y-6">
              <h2 className="text-2xl font-black tracking-tight text-charcoal-500">Parallel Social Crawler</h2>
              <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed">
                The social crawler automates search loops across Reddit, Product Hunt, and key developer channels to scan discussions relating to your target keywords.
              </p>
              <h3 className="text-lg font-extrabold text-charcoal-500 pt-2">Query Structure</h3>
              <p className="text-xs md:text-sm text-charcoal-450 font-semibold leading-relaxed">
                We look for indicators of organic demand. For example:
              </p>
              <pre className="p-4 bg-charcoal-500 text-white rounded-xl font-mono text-xs overflow-x-auto leading-relaxed border border-charcoal-450">
{`// Example search query syntax
{
  "keywords": ["custom pet diet", "dog food allergies"],
  "platforms": ["reddit", "indiehackers"],
  "sentiment": "negative",
  "minUpvotes": 5
}`}
              </pre>
              <p className="text-xs text-charcoal-350 font-semibold">
                This finds users complaining about standard retail kibble, which directly supports the customized subscription box value proposition.
              </p>
            </div>
          )
        },
        {
          id: "reality-check",
          title: "Reality Check & Critiques",
          content: (
            <div className="space-y-6">
              <h2 className="text-2xl font-black tracking-tight text-charcoal-500">Reality Check & Critiques</h2>
              <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed">
                Most AI tools act like yes-men. They greet every concept with praise. AI cofounder contains a dedicated critique layer configured to highlight:
              </p>
              <ul className="list-disc list-inside space-y-3 text-xs md:text-sm text-charcoal-450 font-semibold leading-relaxed">
                <li><span className="font-extrabold text-charcoal-500">Distribution Blocker:</span> How will you acquire users? If your answer is "organic SEO," the model scores distribution difficulty as high.</li>
                <li><span className="font-extrabold text-charcoal-500">Unit Economics:</span> Checking target pricing vs supply costs.</li>
                <li><span className="font-extrabold text-charcoal-500">Legal Hurdles:</span> Verifying medical, transport, or zoning rules.</li>
              </ul>
            </div>
          )
        }
      ]
    }
  ];

  const currentDoc = DOCS.flatMap((sec) => sec.items).find((item) => item.id === activeItem) || DOCS[0].items[0];

  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 lg:pt-32 pb-20 w-full relative z-20 flex">
        {/* Left Sidebar - Desktop */}
        <aside className="hidden lg:block w-72 border-r border-ivory-300/60 p-8 shrink-0 h-[calc(100vh-8rem)] sticky top-32 overflow-y-auto">
          <nav className="space-y-8">
            {DOCS.map((section) => (
              <div key={section.id} className="space-y-3">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-charcoal-300">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActiveItem(item.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`text-sm font-semibold text-left w-full hover:text-copper-500 transition-colors cursor-pointer select-none ${
                          activeItem === item.id ? "text-copper-500 font-extrabold" : "text-charcoal-400"
                        }`}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Mobile Sidebar Overlay Trigger */}
        <div className="lg:hidden fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="h-12 w-12 bg-charcoal-500 hover:bg-charcoal-450 text-white rounded-full flex items-center justify-center shadow-lg transition-transform focus:outline-none"
            aria-label="Open documentation index"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              height="20"
              width="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-0 z-50 bg-ivory-200 px-6 py-6 flex flex-col transition-all duration-300 lg:hidden ${
            isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-4"
          }`}
          role="navigation"
        >
          <div className="flex justify-between items-center border-b border-ivory-300 pb-4">
            <span className="font-extrabold text-charcoal-500 text-lg">Documentation Guide</span>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="w-8 h-8 flex items-center justify-center text-charcoal-400"
              aria-label="Close documentation index"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto pt-6 space-y-8">
            {DOCS.map((section) => (
              <div key={section.id} className="space-y-3">
                <h3 className="text-xs uppercase font-extrabold tracking-widest text-charcoal-300">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActiveItem(item.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`text-base font-semibold text-left w-full hover:text-copper-500 py-1 block ${
                          activeItem === item.id ? "text-copper-500 font-extrabold" : "text-charcoal-400"
                        }`}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Content Panel */}
        <article className="flex-1 p-8 lg:p-16 max-w-3xl overflow-x-hidden min-h-[calc(100vh-8rem)]">
          <div className="transition-opacity duration-200">
            {currentDoc.content}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
