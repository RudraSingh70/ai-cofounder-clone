"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PricingTier {
  name: string;
  desc: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  popular?: boolean;
}

const TIERS: PricingTier[] = [
  {
    name: "Idea",
    desc: "Perfect for testing and structuring your very first concept.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "1 active project workspace",
      "Baseline AI ideation prompts",
      "Basic social discussions scan (10 threads)",
      "Standard interactive visual canvas",
      "Markdown backlog export"
    ],
    ctaText: "Start for free",
    ctaLink: "/onboarding"
  },
  {
    name: "Founder",
    desc: "For serious entrepreneurs validating concepts and building MVPs.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    popular: true,
    badge: "Most Popular",
    features: [
      "Unlimited active project workspaces",
      "Parallel AI research crawls (Reddit, Product Hunt, Forums)",
      "Cited market research report generation",
      "AI Reality Check & critique modes",
      "Custom feature prioritization models",
      "PDF & HTML dashboard export",
      "Priority customer support"
    ],
    ctaText: "Launch with Pro",
    ctaLink: "/onboarding"
  },
  {
    name: "Scale",
    desc: "For consultants, studios, and teams running parallel projects.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Everything in Founder plan",
      "Shared collaborative team workspaces",
      "Custom API keys and raw data access",
      "Upload customized competitor lists",
      "Personal dedicated account manager",
      "Custom legal and data privacy policies"
    ],
    ctaText: "Contact Sales",
    ctaLink: "/onboarding"
  }
];

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 lg:pt-36 pb-20 px-6 max-w-6xl mx-auto w-full relative z-20">
        {/* Background radial linear grid */}
        <div 
          className="absolute inset-x-0 top-0 pointer-events-none" 
          style={{
            height: "100vh",
            backgroundImage: "linear-gradient(to right, rgba(217, 217, 217, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 217, 217, 0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            zIndex: -1,
            maskImage: "radial-gradient(ellipse at top, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse at top, black 40%, transparent 100%)"
          }}
        />

        {/* Headline */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-block py-1 px-4 rounded-full bg-copper-500/10 border border-copper-500/20 text-xs font-bold text-copper-500 uppercase tracking-widest">
            Simple Pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-charcoal-500 tracking-tight leading-none">
            Choose the plan that fits<br />
            <span className="text-copper-500 italic bg-gradient-to-r from-copper-500 to-copper-400 bg-clip-text text-transparent">
              your launch timeline
            </span>
          </h1>
          <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed">
            Stop building in the dark. Bring your product to life with valid data and structure today.
          </p>

          {/* Billing Switch */}
          <div className="pt-6 flex justify-center items-center gap-3 select-none">
            <span className={`text-sm font-semibold transition-colors duration-200 ${billingPeriod === "monthly" ? "text-charcoal-500" : "text-charcoal-350"}`}>
              Monthly billing
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-ivory-400 transition-colors duration-300 focus:outline-none cursor-pointer"
              aria-label="Toggle billing billingPeriod"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-copper-500 shadow-md transition-transform duration-300 ${
                  billingPeriod === "yearly" ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-semibold transition-colors duration-200 ${billingPeriod === "yearly" ? "text-charcoal-500" : "text-charcoal-350"}`}>
              Yearly billing
              <span className="ml-1.5 inline-block text-[10px] uppercase tracking-wider font-extrabold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">
                Save ~20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {TIERS.map((tier) => {
            const price = billingPeriod === "monthly" ? tier.monthlyPrice : tier.yearlyPrice;
            const periodLabel = price === 0 ? "" : billingPeriod === "monthly" ? "/mo" : "/mo, billed yearly";
            
            return (
              <div
                key={tier.name}
                className={`relative rounded-3xl p-8 bg-ivory-50 border transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${
                  tier.popular
                    ? "border-copper-500 shadow-md md:-translate-y-2.5"
                    : "border-ivory-300"
                }`}
              >
                {tier.badge && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-copper-500 text-white text-[10px] uppercase font-bold tracking-widest py-1 px-4.5 rounded-full shadow-sm">
                    {tier.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-black text-charcoal-500 mb-1">{tier.name}</h3>
                  <p className="text-xs text-charcoal-350 leading-relaxed font-semibold mb-6 min-h-[32px]">
                    {tier.desc}
                  </p>
                  
                  {/* Price */}
                  <div className="flex items-baseline text-charcoal-500 mb-8">
                    <span className="text-4xl lg:text-5xl font-black tracking-tight">${price}</span>
                    <span className="text-xs font-semibold text-charcoal-350 ml-1.5">{periodLabel}</span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-ivory-300/60 pt-6 mb-6">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-charcoal-300 block mb-4">
                      Plan Inclusions
                    </span>
                    <ul className="space-y-3.5">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-charcoal-450 leading-relaxed font-semibold">
                          <span className="text-emerald-500 font-bold flex-shrink-0 text-sm">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <Link
                    href={tier.ctaLink}
                    className={`block w-full text-center py-3 rounded-xl text-xs md:text-sm font-extrabold transition-all duration-300 cursor-pointer shadow-sm hover:scale-[1.01] ${
                      tier.popular
                        ? "bg-copper-500 hover:bg-copper-400 text-white"
                        : "bg-gradient-to-b from-ivory-50 to-ivory-100 hover:from-ivory-100 hover:to-ivory-250 border border-ivory-300 hover:border-charcoal-200 text-charcoal-450"
                    }`}
                  >
                    {tier.ctaText}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ link banner */}
        <div className="bg-ivory-50/50 rounded-2xl border border-ivory-300/40 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-extrabold text-charcoal-500 text-sm">Have more questions about the features?</h4>
            <p className="text-xs text-charcoal-350 font-semibold mt-0.5">Explore our comprehensive support documentation or read our FAQ page.</p>
          </div>
          <Link
            href="/docs"
            className="px-5 py-2 text-xs font-extrabold text-charcoal-500 border border-charcoal-200 rounded-lg hover:bg-ivory-250 transition-colors"
          >
            Read documentation
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
