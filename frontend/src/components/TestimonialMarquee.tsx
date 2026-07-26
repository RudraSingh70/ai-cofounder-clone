"use client";

import React from "react";

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  stars: number;
  text?: string;
  highlightedText?: string;
  highlightedTextSuffix?: string;
}

const ROW_ONE: Testimonial[] = [
  {
    name: "Filip Dite",
    role: "Founder, True Zero",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "It guides you through the process effectively.",
    highlightedText: "You can achieve in a few hours what many accelerators accomplish in weeks or months."
  },
  {
    name: "Filipe Prado",
    role: "Founder, Aillustra",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "The app's structured guidance helped me prioritize what truly matters,",
    highlightedText: "saving me from wasting resources on unnecessary features.",
    highlightedTextSuffix: " Its market research capabilities revealed insights I would have otherwise missed."
  },
  {
    name: "Dawn Tepper",
    role: "Founder",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "I just started to dig into aicofounder and I'm so glad that I did!",
    highlightedText: "Having actual validation",
    highlightedTextSuffix: " for a project I have already started (and researched) and finding out more about potential steps has been eye-opening!"
  },
  {
    name: "Francesco Cortese",
    role: "Founder, Sheetmatcher",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "I want to let you know that I'm so much enjoying using aicofounder,",
    highlightedText: "it feels like being supported by an expert assistant/mentor."
  },
  {
    name: "Vicky Rai",
    role: "Founder, Rai Tech Solutions",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "Honestly, incredible.",
    highlightedText: "I've just got my next start up venture idea now and it's been easily validated",
    highlightedTextSuffix: " - all via your platform. That's where I've failed in the past - I build things without validation first."
  },
  {
    name: "Aleksander Walkowski",
    role: "Founder, WebLeads",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "I've tried aicofounder myself to help me with the validation phase -",
    highlightedText: "definitely can recommend."
  }
];

const ROW_TWO: Testimonial[] = [
  {
    name: "Theo Savoy",
    role: "Founder",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "This product is brilliant! It allows you to see things much more clearly, to validate or not directions...",
    highlightedText: "It's even addictive, making you want to launch lots of projects!"
  },
  {
    name: "Benian Tok",
    role: "Founder, FutureSelf",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    highlightedText: "I really love aicofounder,",
    highlightedTextSuffix: " I'm so amazed how well you got the AI to respond and stick to each of the phases."
  },
  {
    name: "Sylvain Petit",
    role: "Founder, TheVillage",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    highlightedText: "It's a true game changer for ideation:",
    highlightedTextSuffix: " helping turn scattered thoughts into structured plans, from market research all the way to feature prioritization."
  },
  {
    name: "Adam Barta",
    role: "Founder, Dev Blocks",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "aicofounder helped me validate and refine my idea from a rough concept into something users actually want. Since then",
    highlightedText: "I recommend this tool to any indie hacker."
  },
  {
    name: "Irena Phaedra",
    role: "Founder, CYcrds",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "Until now everything I have undertaken as an entrepreneur, I have done alone.",
    highlightedText: "Yet your platform is giving me the feeling I am being accompanied,"
  },
  {
    name: "Ace Apolonio",
    role: "Founder, Mindleaf",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
    stars: 5,
    text: "It was a huge help for us at Mindleaf because aicofounder's app uncovered insights we wouldn't have discovered on our own.",
    highlightedText: "We followed the steps on aicofounder, and now we have paying customers."
  }
];

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="flex-shrink-0 w-[280px] h-[350px] mx-2.5 p-5 bg-gradient-to-b from-ivory-50 to-ivory-100 rounded-2xl shadow-md border border-ivory-300/30 flex flex-col justify-between select-none">
      <div>
        <div className="mb-3.5 gap-3.5 flex items-center">
          <img
            src={t.avatar}
            alt={`${t.name} photo`}
            className="w-11 h-11 rounded-full border border-ivory-300 object-cover flex-shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <h3 className="font-bold text-charcoal-500 text-sm truncate">{t.name}</h3>
            <p className="text-xs text-charcoal-350 truncate">{t.role}</p>
          </div>
        </div>
        <div className="text-copper-500 text-lg my-1.5 leading-none">
          {"★".repeat(t.stars)}
        </div>
        <p className="text-charcoal-450 leading-relaxed text-xs lg:text-[13px] overflow-hidden line-clamp-[9]">
          {t.text && <span>{t.text} </span>}
          {t.highlightedText && (
            <mark className="bg-copper-500/20 text-charcoal-500 px-1 rounded font-medium">
              {t.highlightedText}
            </mark>
          )}
          {t.highlightedTextSuffix && <span> {t.highlightedTextSuffix}</span>}
        </p>
      </div>
      <div className="text-[10px] text-charcoal-300 uppercase tracking-widest font-semibold">
        Verified Founder
      </div>
    </div>
  );
}

export default function TestimonialMarquee() {
  return (
    <section className="mb-24 lg:mb-40 overflow-hidden w-full relative z-25 py-4">
      {/* Decorative Gradients Over Ticker Sides */}
      <div className="absolute top-0 left-0 h-full w-12 lg:w-28 bg-gradient-to-r from-ivory-200 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 h-full w-12 lg:w-28 bg-gradient-to-l from-ivory-200 to-transparent z-10 pointer-events-none" />

      {/* Row 1 - scrolling left */}
      <div className="flex my-4 overflow-hidden">
        <div className="flex w-max animate-scrollLeftMobile lg:animate-scrollLeft hover:[animation-play-state:paused]">
          {/* Main List */}
          {ROW_ONE.map((t, idx) => (
            <Card key={`row1-${idx}`} t={t} />
          ))}
          {/* Duplicate for Infinite Scroll */}
          {ROW_ONE.map((t, idx) => (
            <Card key={`row1-dup-${idx}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 - scrolling right */}
      <div className="flex my-4 overflow-hidden">
        <div className="flex w-max animate-scrollRightMobile lg:animate-scrollRight hover:[animation-play-state:paused]">
          {/* Main List */}
          {ROW_TWO.map((t, idx) => (
            <Card key={`row2-${idx}`} t={t} />
          ))}
          {/* Duplicate for Infinite Scroll */}
          {ROW_TWO.map((t, idx) => (
            <Card key={`row2-dup-${idx}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
