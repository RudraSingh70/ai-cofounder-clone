"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const EVENTS: TimelineEvent[] = [
  {
    year: "Early 2024",
    title: "The Blocker Moment",
    description: "After launching three unsuccessful startups in a row, founders David and Felix Heikka realized they spent months writing code for products that nobody actually desired. They decided to map out structured verification questions designed to replace manual accelerator worksheets."
  },
  {
    year: "Summer 2024",
    title: "Bootstrap Validation V1",
    description: "We launched the first prototype combining basic questionnaire screens with a live Reddit feed. Within weeks, early builders used the prototype to validate micro-SaaS widgets, leading to our first paying users."
  },
  {
    year: "Late 2024",
    title: "Visual Canvas Expansion",
    description: "Expanded our structural outline framework into an interactive visual canvas. Organically grew to 30,000+ registered entrepreneurs without spending a single dollar on advertisements."
  },
  {
    year: "Present",
    title: "Next-Gen AI Cofounder",
    description: "Supporting over 70,000+ builders worldwide. Integrating custom AES-256 local encryption keys for strict enterprise data privacy and deploying parallel crawling engines to search for underserved competitor voids in minutes."
  }
];

export default function OurStoryPage() {
  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 lg:pt-36 pb-20 px-6 max-w-4xl mx-auto w-full relative z-20">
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

        {/* Header Title */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block py-1 px-4 rounded-full bg-copper-500/10 border border-copper-500/20 text-xs font-bold text-copper-500 uppercase tracking-widest">
            Our Story
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-charcoal-500 tracking-tight leading-none">
            Built by builders, for<br />
            <span className="text-copper-500 italic bg-gradient-to-r from-copper-500 to-copper-400 bg-clip-text text-transparent">
              indie hackers
            </span>
          </h1>
          <p className="text-sm md:text-base font-semibold text-charcoal-350 leading-relaxed max-w-xl mx-auto">
            We believe that writing code before talking to customers is the easiest way to fail. Here is why we started AI cofounder.
          </p>
        </div>

        {/* Founder Spotlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-6 bg-ivory-50 border border-ivory-300 rounded-3xl flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
              alt="David Heikka"
              className="w-16 h-16 rounded-full object-cover border border-ivory-350 flex-shrink-0"
            />
            <div>
              <h3 className="text-base font-extrabold text-charcoal-500">David Heikka</h3>
              <p className="text-xs text-charcoal-350 uppercase tracking-wider font-semibold mb-1">Co-founder & Product</p>
              <p className="text-xs text-charcoal-450 leading-relaxed font-semibold">"We wanted to build the yes-men antidote for startup ideas."</p>
            </div>
          </div>

          <div className="p-6 bg-ivory-50 border border-ivory-300 rounded-3xl flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
              alt="Felix Heikka"
              className="w-16 h-16 rounded-full object-cover border border-ivory-350 flex-shrink-0"
            />
            <div>
              <h3 className="text-base font-extrabold text-charcoal-500">Felix Heikka</h3>
              <p className="text-xs text-charcoal-350 uppercase tracking-wider font-semibold mb-1">Co-founder & Engineering</p>
              <p className="text-xs text-charcoal-450 leading-relaxed font-semibold">"Our goal was making real customer validation extremely fast."</p>
            </div>
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-ivory-300 ml-4 md:ml-32 space-y-12 pl-6 md:pl-12 py-4">
          {EVENTS.map((event, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <span className="absolute -left-[31px] md:-left-[55px] top-1.5 w-4 h-4 rounded-full border-2 border-copper-500 bg-ivory-200 transition-colors group-hover:bg-copper-500 z-10" />
              
              {/* Year marker on left for desktop */}
              <span className="hidden md:block absolute -left-44 top-0.5 font-extrabold text-sm text-copper-500 text-right w-28">
                {event.year}
              </span>

              {/* Year marker on top for mobile */}
              <span className="block md:hidden font-extrabold text-xs text-copper-500 mb-1">
                {event.year}
              </span>

              <h3 className="text-lg font-extrabold text-charcoal-500 mb-2">
                {event.title}
              </h3>
              <p className="text-xs md:text-sm text-charcoal-450 leading-relaxed font-semibold max-w-2xl">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
