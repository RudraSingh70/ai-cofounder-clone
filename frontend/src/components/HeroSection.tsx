"use client";

import React, { useState, useEffect } from "react";

const STARTUP_IDEAS = [
  "A subscription box service that delivers organic pet food customized to your dog's DNA results.",
  "A WhatsApp-based micro-invoice manager designed specifically for gig workers and freelancers in Europe.",
  "An automated tool that scans local city zoning maps to find prime vacant spaces for urban bee sanctuaries.",
  "An AI tutor that listens to children read stories aloud and dynamically generates interactive vocabulary quests.",
  "A carbon-offset API that integrates directly with small ecommerce checkouts to purchase local soil credits.",
  "A platform matching professional pastry chefs with local home bakers for virtual 1-on-1 apprenticeship programs.",
  "A smart dashboard that helps developers audit and reduce waste across multiple Serverless cloud providers."
];

export default function HeroSection() {
  const [ideaText, setIdeaText] = useState("");
  const [privacyMode, setPrivacyMode] = useState(false);
  const [isSubmitActive, setIsSubmitActive] = useState(false);

  useEffect(() => {
    setIsSubmitActive(ideaText.trim().length > 0);
  }, [ideaText]);

  const handleBrainstorm = () => {
    const randomIndex = Math.floor(Math.random() * STARTUP_IDEAS.length);
    const selectedIdea = STARTUP_IDEAS[randomIndex];
    
    // Smooth typewriter or immediate fill
    setIdeaText(selectedIdea);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaText.trim()) return;
    if (typeof window !== "undefined") {
      localStorage.setItem("aicofounder_draft_idea", ideaText.trim());
      localStorage.setItem("aicofounder_privacy", String(privacyMode));
      window.location.href = "/onboarding";
    }
  };

  return (
    <section className="relative w-full">
      {/* Background radial linear grid */}
      <div 
        className="absolute inset-x-0 top-0 pointer-events-none" 
        style={{
          height: "100vh",
          backgroundImage: "linear-gradient(to right, rgba(217, 217, 217, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 217, 217, 0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          zIndex: 0,
          maskImage: "radial-gradient(ellipse at top, black 50%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black 50%, transparent 100%)"
        }}
      />

      <div className="relative px-4 lg:px-6 min-h-[90svh] flex flex-col justify-center pt-24 lg:pt-32">
        {/* Floating Side Assets - Only Visible on Large Screens */}
        <div className="hidden xl:block absolute inset-0 overflow-hidden pointer-events-none opacity-80">
          <div className="relative w-full h-full max-w-[96rem] mx-auto">
            {/* Left Floating Graphic Panel */}
            <div className="absolute top-[40%] left-[4%] translate-y-[-50%] w-[240px] h-[730px]">
              <div className="absolute scale-[clamp(0.8,calc(100vh/1000px),1)] origin-left">
                <svg className="absolute top-0 left-0" style={{ width: "240px", height: "730px", overflow: "visible", zIndex: 1 }}>
                  <defs>
                    <linearGradient id="phase-spine-fade-top" x1="0" y1="50" x2="0" y2="-130" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#d9d5cc" stopOpacity="1" />
                      <stop offset="100%" stopColor="#d9d5cc" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 80 370 C 80 194, 160 226, 160 50 C 160 -126, 80 -94, 80 -270"
                    stroke="url(#phase-spine-fade-top)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="22 28"
                  />
                  <path
                    d="M 80 370 C 80 546, 160 514, 160 690"
                    stroke="#d9d5cc"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="22 28"
                  />
                </svg>

                {/* Left floating nodes */}
                {/* Node 1 */}
                <div className="absolute left-[120px] top-[10px] w-20 h-20 opacity-60 z-10">
                  <div className="relative rounded-full w-20 h-20 bg-gradient-radial from-[#f5f2fc] to-[#efeafa] border border-[#a98de0]/50 shadow-md flex items-center justify-center">
                    <div className="absolute rounded-full w-[70px] h-[70px] border border-dashed border-[#a98de0]/60 pointer-events-none" />
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" className="text-[#a98de0]" height="32" width="32">
                      <path d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" />
                    </svg>
                  </div>
                </div>

                {/* Node 2 */}
                <div className="absolute left-[40px] top-[330px] w-20 h-20 z-10 animate-float-1">
                  <div className="relative rounded-full w-20 h-20 bg-gradient-radial from-[#ecfaec] to-[#e1f8e1] border-2 border-[#82d682] shadow-md flex items-center justify-center">
                    <div className="absolute rounded-full w-[70px] h-[70px] border border-dashed border-[#68ac68]/30 pointer-events-none" />
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" className="text-[#68ac68]" height="32" width="32">
                      <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                    </svg>
                  </div>
                </div>

                {/* Node 3 */}
                <div className="absolute left-[120px] top-[650px] w-20 h-20 z-10">
                  <div className="relative rounded-full w-20 h-20 bg-gradient-radial from-[#eaf6fd] to-[#e5f4fd] border border-[#a8d4ed] shadow-md flex items-center justify-center">
                    <div className="absolute rounded-full w-[70px] h-[70px] border border-dashed border-[#a0cae2] pointer-events-none" />
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" className="text-[#8fb5ca]" height="32" width="32">
                      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
                    </svg>
                  </div>
                </div>

                {/* User cursor tag */}
                <div className="absolute z-20 animate-float-2 top-[410px] left-[118px]">
                  <div className="relative">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-charcoal-400">
                      <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                    <div className="absolute top-[18px] left-[18px] bg-charcoal-500 text-white text-[11px] font-semibold px-2 py-0.5 rounded-md whitespace-nowrap shadow-sm">
                      You
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Graphic Panel */}
            <div className="absolute top-[15%] right-[4%] w-[220px] pointer-events-auto">
              <div className="rounded-xl bg-ivory-50 border border-charcoal-100 shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                <div className="px-3 py-2.5 border-b border-charcoal-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-charcoal-500 flex-shrink-0" height="14" width="14">
                      <path fill="none" strokeLinejoin="round" strokeWidth="32" d="M416 221.25V416a48 48 0 0 1-48 48H144a48 48 0 0 1-48-48V96a48 48 0 0 1 48-48h98.75a32 32 0 0 1 22.62 9.37l141.26 141.26a32 32 0 0 1 9.37 22.62z" />
                      <path fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" d="M256 56v120a32 32 0 0 0 32 32h120m-232 80h160m-160 80h160" />
                    </svg>
                    <span className="font-semibold text-charcoal-500 text-[11px] truncate">Market research report</span>
                  </div>
                  <div className="h-4 w-4 flex items-center justify-center text-charcoal-350">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="12" width="12">
                      <path d="M17.5858 5H14V3H21V10H19V6.41421L14.7071 10.7071L13.2929 9.29289L17.5858 5ZM3 14H5V17.5858L9.29289 13.2929L10.7071 14.7071L6.41421 19H10V21H3V14Z" />
                    </svg>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[11px] font-bold text-charcoal-500 leading-tight">3 underserved neighborhoods for specialty coffee in Austin</p>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-1.5 bg-charcoal-100 rounded-full w-full" />
                    <div className="h-1.5 bg-charcoal-100 rounded-full w-4/5" />
                    <div className="h-1.5 bg-charcoal-100 rounded-full w-[90%]" />
                  </div>
                  <div className="mt-3.5 border-t border-charcoal-100 pt-2 flex justify-between items-center text-[10px] text-charcoal-350">
                    <span>236 sources verified</span>
                    <span className="text-copper-500 font-semibold">98% Match</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI tag cursor */}
            <div className="absolute z-20 animate-float-1 top-[27%] right-[12%]">
              <div className="relative">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-copper-500" style={{ transform: "scaleX(-1)" }}>
                  <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <div className="absolute top-[18px] right-[18px] bg-copper-500 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-sm whitespace-nowrap">
                  AI
                </div>
              </div>
            </div>

            {/* Insight stick-note card */}
            <div className="absolute z-10 bottom-[18%] right-[6%] w-[160px] pointer-events-auto">
              <div 
                className="rounded-xl p-4 text-center transform hover:rotate-1 transition-all duration-300 cursor-default" 
                style={{
                  background: "linear-gradient(to bottom, #fcf59d, #fff8ac)",
                  border: "1px solid #e6d54a",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                  minHeight: "120px"
                }}
              >
                <p className="text-[12px] text-charcoal-450 leading-relaxed">
                  <span className="font-bold block text-charcoal-500 mb-1">Key insight</span>
                  No direct competitor in the local market currently offers carbon-offset loyalty cards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center text-center relative z-10 px-4">
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Pill Header */}
            <div className="mb-6 px-4 py-1.5 inline-flex items-center bg-gradient-to-r from-charcoal-450 to-charcoal-500 rounded-full shadow-md">
              <span className="text-[11px] lg:text-[12px] font-bold text-white tracking-wider uppercase leading-none">
                AI cofounder
              </span>
            </div>

            {/* Headline */}
            <h1 className="max-w-2xl mb-4 text-4xl md:text-5xl lg:text-6xl font-black text-charcoal-500 leading-[1.08] tracking-tight">
              Make something people<br />
              <span className="text-copper-500 font-extrabold italic bg-gradient-to-r from-copper-500 to-copper-400 bg-clip-text text-transparent">
                actually want
              </span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl mb-10 text-lg md:text-xl font-medium text-charcoal-350">
              Research markets, brainstorm suggestions, and build your product alongside your AI cofounder.
            </p>

            {/* Input Form Box */}
            <div className="max-w-2xl w-full">
              <form onSubmit={handleSubmit} className="relative mb-5 p-3.5 bg-ivory-50 border border-ivory-300 rounded-3xl shadow-lg transition-all duration-300 hover:border-charcoal-200">
                <textarea
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  className="w-full pr-14 rounded-xl px-3 py-3 text-base text-charcoal-500 bg-transparent placeholder:text-charcoal-250 focus:outline-none resize-none overflow-y-auto"
                  style={{ minHeight: "100px", maxHeight: "200px" }}
                  placeholder={
                    privacyMode
                      ? "Describe your private idea here (Privacy mode active - data is encrypted)..."
                      : "I want to build a platform that turns side projects into real businesses..."
                  }
                />
                
                <button
                  type="submit"
                  disabled={!isSubmitActive}
                  className={`absolute bottom-5.5 right-5.5 w-10 h-10 flex items-center justify-center text-white rounded-xl transition-all duration-300 ${
                    isSubmitActive 
                      ? "bg-copper-500 hover:bg-copper-400 shadow-md cursor-pointer hover:scale-105" 
                      : "bg-copper-500/35 cursor-not-allowed"
                  }`}
                  aria-label="Send message"
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" height="16" width="16">
                    <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2 160 448c0 17.7 14.3 32 32 32s32-14.3 32-32l0-306.7L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                  </svg>
                </button>
              </form>

              {/* Action Buttons Below Box */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-2">
                {/* Brainstorm Button */}
                <button
                  type="button"
                  onClick={handleBrainstorm}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-b from-ivory-50 to-ivory-100 hover:from-ivory-100 hover:to-ivory-250 border border-ivory-300 hover:border-charcoal-200 text-charcoal-450 font-semibold rounded-full shadow-sm transition-all duration-200 cursor-pointer scale-100 hover:scale-[1.02] active:scale-95"
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" className="w-4 h-4 text-copper-500" height="1em" width="1em">
                    <path d="M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" />
                  </svg>
                  <span className="text-sm">Brainstorm an idea for me</span>
                </button>

                {/* Privacy mode Switch */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 select-none">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 256 256" className={`w-4 h-4 transition-colors duration-300 ${privacyMode ? "text-copper-500" : "text-charcoal-350"}`} height="1em" width="1em">
                      <path d="M244,104H219.21L175.82,44.24a20,20,0,0,0-31.61-.94L131.39,58.16c-.1.11-.2.23-.29.35a4,4,0,0,1-6.2,0c-.09-.12-.19-.24-.29-.35L111.79,43.3a20,20,0,0,0-31.61.94L36.79,104H12a12,12,0,0,0,0,24H244a12,12,0,0,0,0-24ZM96.62,62.45l9.69,11.24a28,28,0,0,0,43.38,0l9.69-11.24L189.55,104H66.45ZM180,140a40.07,40.07,0,0,0-38.16,28H114.16a40,40,0,1,0,0,24h27.68A40,40,0,1,0,180,140ZM76,196a16,16,0,1,1,16-16A16,16,0,0,1,76,196Zm104,0a16,16,0,1,1,16-16A16,16,0,0,1,180,196Z" />
                    </svg>
                    <span className="text-sm font-semibold text-charcoal-450">Privacy mode</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrivacyMode(!privacyMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
                      privacyMode ? "bg-copper-500" : "bg-ivory-400"
                    }`}
                    aria-label="Toggle privacy mode"
                    aria-pressed={privacyMode}
                  >
                    <span className="sr-only">Enable privacy mode</span>
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                        privacyMode ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Social Proof Avatars bottom list */}
          <div className="mt-16 mb-8 flex justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-ivory-50/50 backdrop-blur-sm border border-ivory-300/60 px-5 py-2.5 rounded-full shadow-sm">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80",
                ].map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`Founder ${index + 1}`}
                    className="w-8 h-8 rounded-full border-2 border-ivory-50 object-cover flex-shrink-0"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-charcoal-500">
                Trusted by 70,000+ entrepreneurs worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
