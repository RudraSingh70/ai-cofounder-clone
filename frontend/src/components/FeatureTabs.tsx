"use client";

import React, { useState } from "react";

interface Feature {
  id: string;
  badge: string;
  title: string;
  description: string;
  mockup: React.ReactNode;
}

export default function FeatureTabs() {
  const [activeTab, setActiveTab] = useState("ai-cofounder");

  const FEATURES: Feature[] = [
    {
      id: "ai-cofounder",
      badge: "AI cofounder",
      title: "Designed for making products",
      description: "Work with your AI through structured phases taking you from idea to validation and launch plans.",
      mockup: (
        <div className="w-full h-full bg-charcoal-500 text-white rounded-xl p-5 border border-charcoal-450 shadow-inner flex flex-col justify-between">
          <div className="border-b border-charcoal-400 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-charcoal-200">Session with AI Cofounder</span>
            </div>
            <span className="text-[10px] text-charcoal-300 font-mono">Phase 1: Validation</span>
          </div>
          <div className="my-4 flex-1 space-y-3.5 overflow-y-auto pr-1">
            <div className="bg-charcoal-450 p-3 rounded-lg max-w-[85%] self-start border border-charcoal-400/20 text-xs">
              <p className="font-semibold text-copper-400 mb-0.5">AI Cofounder</p>
              Let's analyze your organic dog food subscription box. What is your unfair advantage over existing mass-market retail brands?
            </div>
            <div className="bg-copper-500 p-3 rounded-lg max-w-[85%] ml-auto border border-copper-400/20 text-xs text-white">
              <p className="font-semibold text-white/80 mb-0.5">You</p>
              We personalize food recipes based on the dog's breed and physical activity, direct from organic farms.
            </div>
            <div className="bg-charcoal-450 p-3 rounded-lg max-w-[85%] self-start border border-charcoal-400/20 text-xs">
              <p className="font-semibold text-copper-400 mb-0.5">AI Cofounder</p>
              Excellent point. That addresses a growing health concern. Let's do some Reddit research to see how often dog owners complain about standard retail food allergies.
            </div>
          </div>
          <div className="h-9 bg-charcoal-450 rounded-lg flex items-center px-3 justify-between border border-charcoal-400/35">
            <span className="text-xs text-charcoal-300">Ask your cofounder anything...</span>
            <span className="text-[10px] bg-charcoal-400 text-charcoal-200 px-1.5 py-0.5 rounded">Enter</span>
          </div>
        </div>
      )
    },
    {
      id: "research",
      badge: "Research",
      title: "Do market research in minutes",
      description: "Find out what people really want by searching through thousands of social media discussions in parallel.",
      mockup: (
        <div className="w-full h-full bg-ivory-50 text-charcoal-500 rounded-xl p-5 border border-charcoal-100 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-charcoal-100 pb-3">
            <span className="text-xs font-bold text-charcoal-500">Social Discussion Audit</span>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">142 threads scanned</span>
          </div>
          <div className="flex-1 my-4 space-y-3.5">
            <div className="p-3 bg-white rounded-lg border border-charcoal-100 shadow-sm">
              <div className="flex justify-between text-[10px] text-charcoal-350 font-bold mb-1">
                <span>r/dogadvice (Reddit)</span>
                <span>2.4k upvotes</span>
              </div>
              <p className="text-xs text-charcoal-500 font-semibold italic">\"My Golden Retriever keeps itching, the vet says it is standard kibble fillers...\"</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-charcoal-100 shadow-sm">
              <div className="flex justify-between text-[10px] text-charcoal-350 font-bold mb-1">
                <span>r/Goldendoodles (Reddit)</span>
                <span>842 upvotes</span>
              </div>
              <p className="text-xs text-charcoal-500 font-semibold italic">\"Struggling to find allergy-safe recipes that don't cost an arm and a leg...\"</p>
            </div>
          </div>
          <div className="bg-copper-500/10 p-3 rounded-lg border border-copper-500/20 text-xs text-charcoal-500">
            <span className="font-bold text-copper-500">Validation Insight:</span> High volume of organic diet complaints confirmed. Targeted keyword validation score is high.
          </div>
        </div>
      )
    },
    {
      id: "canvas",
      badge: "Canvas",
      title: "Visual canvas to bring your product to life",
      description: "Turn concepts into something real. Organize your ideas, add notes, and get a complete overview of your product.",
      mockup: (
        <div className="w-full h-full bg-ivory-100 rounded-xl p-4 border border-charcoal-100 flex flex-col">
          <div className="flex items-center gap-2 mb-3.5">
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="text-xs font-bold text-charcoal-500">Product Map Canvas</span>
          </div>
          <div className="grid grid-cols-2 gap-3 flex-1">
            <div className="bg-[#fffbb8] p-3 rounded-lg border border-[#e6d54a] shadow-sm flex flex-col justify-between">
              <h4 className="text-[11px] font-bold text-charcoal-500 uppercase tracking-wider">Target Audience (ICP)</h4>
              <p className="text-[10px] text-charcoal-450 leading-snug">Pet parents of dogs with sensitive stomachs & premium diet buyers.</p>
            </div>
            <div className="bg-[#e2f5ff] p-3 rounded-lg border border-[#a8d4ed] shadow-sm flex flex-col justify-between">
              <h4 className="text-[11px] font-bold text-charcoal-500 uppercase tracking-wider">Core Value Prop</h4>
              <p className="text-[10px] text-charcoal-450 leading-snug">Personalized subscription diet using organic fresh ingredients.</p>
            </div>
            <div className="bg-[#ffe8e8] p-3 rounded-lg border border-[#e8a2a2] shadow-sm flex flex-col justify-between col-span-2">
              <h4 className="text-[11px] font-bold text-charcoal-500 uppercase tracking-wider">Features Phase 1 MVP</h4>
              <p className="text-[10px] text-charcoal-450 leading-snug">DNA Questionnaire, custom recipe algorithm, weekly subscription delivery checkout.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "everyone",
      badge: "For everyone",
      title: "For every founder and product",
      description: "Build your first app, expand your consulting service, or launch your next clothing brand with ease.",
      mockup: (
        <div className="w-full h-full bg-white rounded-xl p-5 border border-charcoal-100 flex flex-col justify-between">
          <span className="text-xs font-bold text-charcoal-500 border-b border-charcoal-100 pb-2 block">Choose Project Template</span>
          <div className="grid grid-cols-3 gap-2.5 my-4">
            {[
              { emoji: "📱", label: "SaaS App" },
              { emoji: "💼", label: "Consultancy" },
              { emoji: "👕", label: "E-Commerce" },
              { emoji: "🎨", label: "Creator Brand" },
              { emoji: "🏠", label: "Local Shop" },
              { emoji: "🤖", label: "AI Agent" }
            ].map((item, idx) => (
              <div key={idx} className="p-3 bg-ivory-50 rounded-lg border border-ivory-300 hover:border-copper-500 transition-all text-center flex flex-col items-center justify-center">
                <span className="text-lg mb-1">{item.emoji}</span>
                <span className="text-[9px] font-semibold text-charcoal-400">{item.label}</span>
              </div>
            ))}
          </div>
          <span className="text-[10px] text-charcoal-300 text-center block font-semibold">12+ industry frameworks preloaded</span>
        </div>
      )
    },
    {
      id: "critical",
      badge: "Critical",
      title: "Intelligent and critical feedback",
      description: "Your idea to sell hats for ducks won't be greeted with generic praise. Get realistic, critical critiques.",
      mockup: (
        <div className="w-full h-full bg-[#fff5f5] rounded-xl p-5 border border-[#fed7d7] flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-[#feb2b2] pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-xs font-bold text-rose-800">Cofounder Reality Check</span>
          </div>
          <div className="my-4 bg-white p-3.5 rounded-lg border border-[#feb2b2]/40 shadow-sm">
            <p className="text-[11px] text-rose-800 font-bold uppercase tracking-wider mb-1">Critique Alert</p>
            <p className="text-xs text-charcoal-500 leading-relaxed font-semibold italic">
              \"While duck hats have a high viral social media factor, the repeatable market size is extremely small and shipping costs exceed standard margins. Suggest pivoting to pet costume rentals.\"
            </p>
          </div>
          <div className="flex justify-between items-center text-[10px] text-charcoal-350">
            <span>Critical analysis score: 8.5/10</span>
            <span className="text-rose-600 font-bold">Unfeasible Concept</span>
          </div>
        </div>
      )
    },
    {
      id: "secure",
      badge: "Secure",
      title: "Secure with privacy in mind",
      description: "Industry-standard data encryption and privacy modes keep your proprietary project ideas secure.",
      mockup: (
        <div className="w-full h-full bg-[#f6fcf9] rounded-xl p-5 border border-[#c6f6d5] flex flex-col justify-between items-center text-center">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 my-2">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-emerald-800">AES-256 Client-Side Encryption</h4>
            <p className="text-[11px] text-charcoal-400 leading-snug px-4">Your workspace data is cryptographically hashed before hitting the sync cluster.</p>
          </div>
          <div className="bg-emerald-100 px-3 py-1 rounded-full text-[10px] text-emerald-800 font-bold tracking-wide mt-2">
            PRIVACY PROTOCOL ACTIVE
          </div>
        </div>
      )
    }
  ];

  const activeFeature = FEATURES.find((f) => f.id === activeTab) || FEATURES[0];

  return (
    <section className="mb-28 lg:mb-60 max-w-6xl mx-auto px-6 relative z-25">
      <div className="flex flex-col lg:flex-row lg:gap-16">
        {/* Left Column: Feature List */}
        <div className="w-full lg:w-1/2 space-y-6 lg:space-y-12">
          {FEATURES.map((f) => {
            const isActive = f.id === activeTab;
            return (
              <div
                key={f.id}
                onClick={() => setActiveTab(f.id)}
                className={`flex flex-col py-6 lg:py-8 px-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? "bg-ivory-50 border border-ivory-300 shadow-md scale-[1.01]" 
                    : "bg-transparent border border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                {/* Mobile Preview (Visible on small screens right inside the accordion card) */}
                <div className="inline-block self-start py-0.5 px-4.5 rounded-full shadow-md bg-gradient-to-r from-charcoal-400 to-charcoal-500 mb-3.5">
                  <span className="text-[11px] text-white font-bold tracking-wider uppercase">
                    {f.badge}
                  </span>
                </div>
                
                <h2 className="text-2xl lg:text-3xl font-black text-charcoal-500 tracking-tight">
                  {f.title}
                </h2>
                
                <p className="mt-3 text-sm lg:text-base font-semibold text-charcoal-350 leading-relaxed">
                  {f.description}
                </p>

                {/* Inline Mockup for Mobile devices */}
                <div className="block lg:hidden mt-6">
                  <div className="relative p-1.5 bg-ivory-100 rounded-2xl shadow-lg border border-ivory-300">
                    <div className="h-[230px] rounded-xl overflow-hidden">
                      {f.mockup}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Sticky Mockup Display (Only Visible on Desktop) */}
        <div className="hidden lg:block w-full lg:w-1/2">
          <div className="lg:sticky lg:top-1/2 lg:-translate-y-1/2 flex justify-center lg:justify-end">
            <div className="relative p-2.5 bg-ivory-50/40 rounded-3xl shadow-xl border border-ivory-300 max-w-[450px] w-full">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-ivory-100 relative shadow-inner">
                <div className="w-full h-full transition-opacity duration-300">
                  {activeFeature.mockup}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
