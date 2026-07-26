"use client";

import React from "react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="mb-24 lg:mb-40 px-6 relative z-25">
      <div className="max-w-5xl mx-auto rounded-3xl bg-charcoal-500 border border-charcoal-450 text-white p-8 lg:p-16 text-center relative overflow-hidden shadow-2xl">
        {/* Background Grid Pattern inside CTA */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(217, 217, 217, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 217, 217, 0.15) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage: "radial-gradient(circle at center, black, transparent 90%)"
          }}
        />

        <div className="relative z-10 space-y-6">
          <div className="inline-block py-1 px-4.5 rounded-full bg-copper-500/20 border border-copper-500/30 text-xs font-bold text-copper-400 tracking-widest uppercase">
            Start Building Today
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black tracking-tight max-w-2xl mx-auto leading-[1.1]">
            Make something people<br />
            <span className="text-copper-500 italic bg-gradient-to-r from-copper-500 to-copper-400 bg-clip-text text-transparent">
              actually want
            </span>
          </h2>
          
          <p className="text-sm md:text-base font-semibold text-charcoal-200 max-w-md mx-auto leading-relaxed">
            Join over 70,000 founders who use their AI cofounder to brainstorm, research, and plan their products.
          </p>

          <div className="pt-6">
            <Link
              href="/onboarding"
              className="inline-block px-8 py-3.5 bg-copper-500 hover:bg-copper-400 text-white font-extrabold rounded-xl shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer select-none text-sm md:text-base"
            >
              Get started for free
            </Link>
          </div>

          <div className="text-[10px] text-charcoal-300 font-bold uppercase tracking-widest pt-4">
            ⚡ Setup in under 2 minutes • No credit card required
          </div>
        </div>
      </div>
    </section>
  );
}
