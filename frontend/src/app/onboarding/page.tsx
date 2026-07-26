"use client";

import React, { useState } from "react";
import Link from "next/link";

interface StepOption {
  value: string;
  label: string;
  desc: string;
  icon: string;
}

const STEP_2_OPTIONS: StepOption[] = [
  { value: "saas", label: "Micro-SaaS or Web App", desc: "Software solutions, widgets, integrations, or developer tools.", icon: "💻" },
  { value: "agency", label: "Agency or Service", desc: "Consulting, design houses, marketing hubs, or freelance work.", icon: "🤝" },
  { value: "commerce", label: "E-Commerce or Brand", desc: "Physical goods, clothing lines, dropshipping, or food boxes.", icon: "📦" },
  { value: "content", label: "Content or Community", desc: "Newsletters, paid courses, podcasts, or community portals.", icon: "✍️" }
];

const STEP_3_OPTIONS: StepOption[] = [
  { value: "validation", label: "Finding Customer Demand", desc: "Not sure if people actually want this or how to reach them.", icon: "🎯" },
  { value: "product", label: "Structuring & Planning", desc: "Need a clear roadmap, backlog priorities, and competitor maps.", icon: "🗺️" },
  { value: "code", label: "Building & Launching", desc: "Struggling with architecture, developer handoff, or landing page.", icon: "🚀" }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projectType, setProjectType] = useState("");
  const [primaryBlocker, setPrimaryBlocker] = useState("");
  const [loading, setLoading] = useState(false);
  const [draftIdea, setDraftIdea] = useState("");

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const idea = localStorage.getItem("aicofounder_draft_idea");
      if (idea) {
        setDraftIdea(idea);
      }
    }
  }, []);

  const handleNext = () => {
    if (step === 1 && (!name || !email || !password)) {
      alert("Please fill out all credentials.");
      return;
    }
    if (step === 2 && !projectType) {
      alert("Please select a project type.");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleComplete = async () => {
    if (!primaryBlocker) {
      alert("Please select a blocker.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, projectType, primaryBlocker })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to register");
      
      localStorage.setItem("cofounder_token", data.token);

      // Submit draft idea as the first project if it exists
      if (draftIdea) {
        try {
          await fetch("http://localhost:3001/api/projects", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${data.token}`
            },
            body: JSON.stringify({ ideaText: draftIdea })
          });
        } catch (projErr) {
          console.error("Failed to auto-submit draft project:", projErr);
        }
      }
      
      localStorage.removeItem("aicofounder_draft_idea");

      alert(`Welcome aboard, ${name}! Your AI cofounder workspace is ready.`);
      window.location.href = "/";
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage = (step / 3) * 100;

  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col justify-center items-center px-6 py-12">
      {/* Background radial linear grid */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(to right, rgba(217, 217, 217, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 217, 217, 0.2) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 0,
          maskImage: "radial-gradient(circle at center, black 60%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 60%, transparent 100%)"
        }}
      />

      {/* Back button home */}
      <div className="absolute top-8 left-6 md:left-12 z-20">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-bold text-charcoal-450 hover:text-copper-500 transition-colors"
        >
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="16" width="16" xmlns="http://www.w3.org/2000/svg">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to home
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-[540px] bg-ivory-50 border border-ivory-300 rounded-3xl p-8 lg:p-10 shadow-xl flex flex-col justify-between min-h-[500px]">
        {/* Top Progress bar */}
        <div>
          <div className="w-full h-1.5 bg-ivory-300 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-copper-500 transition-all duration-300 ease-in-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* STEP 1: Account setup */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-xl lg:text-2xl font-black text-charcoal-500 tracking-tight">Create your cofounder workspace</h1>
                <p className="text-xs text-charcoal-350 font-semibold">Let's set up your profile credentials before starting.</p>
                {draftIdea && (
                  <div className="mt-3.5 p-3.5 bg-copper-500/10 border border-copper-500/25 rounded-xl flex items-start gap-2.5 text-left">
                    <span className="text-copper-500 text-sm mt-0.5">🚀</span>
                    <div>
                      <span className="text-[10px] uppercase font-extrabold text-copper-500 tracking-wider block">Your Idea Draft</span>
                      <p className="text-xs text-charcoal-450 font-semibold leading-relaxed line-clamp-2 mt-0.5">"{draftIdea}"</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-charcoal-350 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-ivory-300 rounded-xl focus:border-charcoal-400 focus:outline-none placeholder:text-charcoal-250 text-charcoal-500 font-semibold"
                    placeholder="Alex Chen"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-charcoal-350 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-ivory-300 rounded-xl focus:border-charcoal-400 focus:outline-none placeholder:text-charcoal-250 text-charcoal-500 font-semibold"
                    placeholder="alex@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-charcoal-350 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-ivory-300 rounded-xl focus:border-charcoal-400 focus:outline-none placeholder:text-charcoal-250 text-charcoal-500 font-semibold"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Project types */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-xl lg:text-2xl font-black text-charcoal-500 tracking-tight">What are you building?</h1>
                <p className="text-xs text-charcoal-350 font-semibold">Select the category that best describes your business concept.</p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {STEP_2_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setProjectType(opt.value)}
                    className={`w-full flex items-start gap-4 p-4 border rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                      projectType === opt.value
                        ? "border-copper-500 bg-copper-500/5 shadow-sm"
                        : "border-ivory-300 bg-white hover:border-charcoal-200"
                    }`}
                  >
                    <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                    <div>
                      <h3 className="text-sm font-extrabold text-charcoal-500">{opt.label}</h3>
                      <p className="text-xs text-charcoal-350 font-semibold leading-relaxed mt-0.5">{opt.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Blockers */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-xl lg:text-2xl font-black text-charcoal-500 tracking-tight">What is your primary blocker?</h1>
                <p className="text-xs text-charcoal-350 font-semibold">We will tailor your cofounder workspace guides based on this selection.</p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {STEP_3_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setPrimaryBlocker(opt.value)}
                    className={`w-full flex items-start gap-4 p-4 border rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                      primaryBlocker === opt.value
                        ? "border-copper-500 bg-copper-500/5 shadow-sm"
                        : "border-ivory-300 bg-white hover:border-charcoal-200"
                    }`}
                  >
                    <span className="text-2xl flex-shrink-0">{opt.icon}</span>
                    <div>
                      <h3 className="text-sm font-extrabold text-charcoal-500">{opt.label}</h3>
                      <p className="text-xs text-charcoal-350 font-semibold leading-relaxed mt-0.5">{opt.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions Row */}
        <div className="mt-10 pt-6 border-t border-ivory-300/60 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-5 py-3 text-xs font-extrabold text-charcoal-500 border border-charcoal-200 rounded-xl hover:bg-ivory-250 transition-colors cursor-pointer"
            >
              Back
            </button>
          ) : (
            <span className="text-xs font-semibold text-charcoal-300">
              Already have an account?{" "}
              <Link href="/signin" className="text-copper-500 font-extrabold hover:text-copper-400">
                Sign in
              </Link>
            </span>
          )}

          {step < 3 ? (
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white text-xs font-extrabold rounded-xl shadow-md transition-all hover:scale-[1.01] cursor-pointer"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={loading}
              className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white text-xs font-extrabold rounded-xl shadow-md transition-all hover:scale-[1.01] cursor-pointer flex items-center gap-1.5"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating...
                </>
              ) : (
                "Finish Setup"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
