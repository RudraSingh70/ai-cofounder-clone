"use client";

import React, { useState } from "react";

interface Story {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  bgGradient: string;
  videoPlaceholder: string;
}

interface Project {
  name: string;
  tag: string;
  description: string;
  emoji: string;
  milestones: string[];
  color: string;
}

const STORIES: Story[] = [
  {
    name: "Chelsea Hoffmaster",
    role: "Founder, Bloomly",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    quote: "It doesn't just do something for you. It makes you think differently and helped me think about details I would have overlooked.",
    bgGradient: "from-purple-500/10 to-indigo-500/10",
    videoPlaceholder: "Design System & Loyalty App Research"
  },
  {
    name: "Federico Nigro",
    role: "Product Consultant",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    quote: "Even as a consultant I'm saving a lot of time because otherwise if I had to do without the tool it would take for sure more than one week.",
    bgGradient: "from-blue-500/10 to-teal-500/10",
    videoPlaceholder: "B2B SaaS Competitive Gap Analysis"
  },
  {
    name: "Mohit Vaswani",
    role: "Founder, OneManDB",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    quote: "Building a product that people really want is hard. But not now, aicofounder is the perfect platform for creating products users will love.",
    bgGradient: "from-amber-500/10 to-orange-500/10",
    videoPlaceholder: "Database Schema Visual Planning Session"
  }
];

const PROJECTS: Project[] = [
  {
    name: "Dev Blocks",
    tag: "Visual React Builder",
    description: "An interactive, low-code interface to assemble premium web designs and React structures without coding.",
    emoji: "🧱",
    milestones: ["Market Size validated", "Competitor analysis", "2,400+ signups"],
    color: "border-purple-200 hover:border-purple-400 bg-purple-500/5 text-purple-700"
  },
  {
    name: "Cultural City Cards",
    tag: "Travel Exploration Canvas",
    description: "Interactive regional digital postcards that unlock location-based quests, historical stories, and discounts.",
    emoji: "🗺️",
    milestones: ["ICP identified", "Pricing strategy", "Local partnership guides"],
    color: "border-teal-200 hover:border-teal-400 bg-teal-500/5 text-teal-700"
  },
  {
    name: "Aiflo",
    tag: "Automation Pipelines",
    description: "Connect multiple AI endpoints and API tasks into unified logic runs without maintaining backend servers.",
    emoji: "🌊",
    milestones: ["API security validation", "Pricing audit", "Beta launch roadmap"],
    color: "border-blue-200 hover:border-blue-400 bg-blue-500/5 text-blue-700"
  },
  {
    name: "Resumatch",
    tag: "AI CV Optimizers",
    description: "Compare your resume directly with dynamic job descriptions, suggesting instant vocabulary fits to beat candidate screeners.",
    emoji: "📄",
    milestones: ["Reddit keyword query success", "Value prop optimized", "10k monthly audits"],
    color: "border-amber-200 hover:border-amber-400 bg-amber-500/5 text-amber-700"
  },
  {
    name: "WeddingPad",
    tag: "Interactive Event Visualizer",
    description: "Collaborate on a visual canvas with wedding planners, florist portfolios, floor layout templates, and budget tags.",
    emoji: "💍",
    milestones: ["B2C customer research", "Feature prioritization", "Launching shortly"],
    color: "border-rose-200 hover:border-rose-400 bg-rose-500/5 text-rose-700"
  },
  {
    name: "RankHero",
    tag: "SEO Keyword Monitor",
    description: "Tracks site queries in the background and sends weekly performance changes directly to Slack channels.",
    emoji: "📈",
    milestones: ["Niche underserved identified", "B2B sales templates", "Stripe integration setup"],
    color: "border-indigo-200 hover:border-indigo-400 bg-indigo-500/5 text-indigo-700"
  }
];

export default function FounderProjects() {
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const activeStory = STORIES[activeStoryIdx];

  return (
    <section className="mb-28 lg:mb-60 max-w-6xl mx-auto px-6 relative z-25">
      {/* Testimonials Video / Story Slider */}
      <div className="mb-24 text-center">
        <h2 className="mb-3 text-3xl md:text-4xl lg:text-5xl font-black text-charcoal-500 tracking-tight">
          Loved by builders worldwide
        </h2>
        <p className="text-base lg:text-lg font-medium text-charcoal-350 max-w-lg mx-auto">
          Hear from early founders who validated, prioritized, and structured their ideas using AI cofounder.
        </p>

        {/* Story Widget Display */}
        <div className="mt-12 bg-ivory-50 border border-ivory-300 rounded-3xl p-6 lg:p-10 shadow-lg max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Block Representation */}
            <div className={`h-[240px] rounded-2xl bg-gradient-to-br ${activeStory.bgGradient} border border-charcoal-100 flex flex-col justify-between p-6 shadow-inner relative overflow-hidden`}>
              <div className="flex items-center gap-1.5 text-xs text-charcoal-350 font-bold uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-copper-500 animate-ping" />
                Case Study Session
              </div>
              <div className="text-center font-bold text-charcoal-500 text-sm py-4">
                💼 {activeStory.videoPlaceholder}
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center justify-between border border-charcoal-100 text-[10px] text-charcoal-400 font-bold">
                <span>Play customer story audio</span>
                <span className="text-copper-500 font-bold">► Play</span>
              </div>
            </div>

            {/* Quote Block */}
            <div className="text-left space-y-4">
              <div className="text-copper-500 text-xl font-bold leading-none">★★★★★</div>
              <p className="text-sm md:text-base font-semibold text-charcoal-450 leading-relaxed italic">
                "{activeStory.quote}"
              </p>
              <div className="flex items-center gap-3.5 pt-2">
                <img
                  src={activeStory.avatar}
                  alt={activeStory.name}
                  className="w-10 h-10 rounded-full border border-ivory-300 object-cover flex-shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <h4 className="font-bold text-charcoal-500 text-xs truncate">{activeStory.name}</h4>
                  <p className="text-[10px] text-charcoal-350 uppercase tracking-widest font-bold">{activeStory.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="mt-8 flex justify-center gap-3">
            {STORIES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStoryIdx(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeStoryIdx === idx ? "w-8 bg-copper-500" : "w-2.5 bg-ivory-400"
                }`}
                aria-label={`Show story ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Founder Projects */}
      <div className="mt-28">
        <div className="text-center mb-12">
          <h2 className="mb-3 text-2xl lg:text-3xl font-black text-charcoal-500 tracking-tight">
            Created with AI cofounder
          </h2>
          <p className="text-sm lg:text-base font-semibold text-charcoal-350">
            Browse through active projects building and validation checkpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 bg-ivory-50 border border-ivory-300/60 shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 cursor-default flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-2xl">{project.emoji}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-copper-500 bg-copper-500/10 px-2.5 py-0.5 rounded-full">
                    Validated
                  </span>
                </div>
                <h3 className="text-lg font-bold text-charcoal-500 mb-1">{project.name}</h3>
                <span className="text-[11px] font-bold text-charcoal-350 uppercase block mb-3.5">
                  {project.tag}
                </span>
                <p className="text-xs text-charcoal-450 leading-relaxed mb-6 font-semibold">
                  {project.description}
                </p>
              </div>

              {/* Milestones list */}
              <div className="border-t border-ivory-300 pt-4 space-y-2">
                <span className="text-[9px] uppercase tracking-wider font-bold text-charcoal-300 block mb-1">
                  AI Validation Milestones
                </span>
                {project.milestones.map((m, mIdx) => (
                  <div key={mIdx} className="flex items-center gap-2 text-[10px] text-charcoal-450 font-bold">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
