"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to login");
      localStorage.setItem("cofounder_token", data.token);
      window.location.href = "/";
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col justify-center items-center px-6">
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

      {/* Back button */}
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

      <div className="relative z-10 w-full max-w-[420px] bg-ivory-50 border border-ivory-300 rounded-3xl p-8 lg:p-10 shadow-xl space-y-8">
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div className="flex justify-center items-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 240 50"
              className="h-9 text-charcoal-500 fill-current"
            >
              <circle cx="25" cy="25" r="16" className="fill-copper-500" />
              <path d="M25 13 C 28 20, 20 28, 25 37" stroke="#ffffff" strokeWidth="3" fill="none" />
              <text x="52" y="34" fontSize="22" fontWeight="800" letterSpacing="-0.5" className="fill-charcoal-500">
                ai cofounder
              </text>
            </svg>
          </div>
          <h1 className="text-xl lg:text-2xl font-black text-charcoal-500 tracking-tight">Welcome back</h1>
          <p className="text-xs text-charcoal-350 font-semibold">Sign in to resume validating and planning your product.</p>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={() => alert("OAuth connection simulation...")}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-white border border-ivory-300 hover:border-charcoal-200 rounded-xl text-xs font-bold text-charcoal-500 shadow-sm transition-all duration-200 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          <button
            onClick={() => alert("OAuth connection simulation...")}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-white border border-ivory-300 hover:border-charcoal-200 rounded-xl text-xs font-bold text-charcoal-500 shadow-sm transition-all duration-200 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            Continue with GitHub
          </button>
        </div>

        {/* Separator */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-x-0 h-[1px] bg-ivory-300" />
          <span className="relative bg-ivory-50 px-3 text-[10px] uppercase font-bold tracking-widest text-charcoal-300">
            Or use email
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-charcoal-350 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 text-sm bg-white border border-ivory-300 rounded-xl focus:border-charcoal-400 focus:outline-none placeholder:text-charcoal-250 text-charcoal-500 font-semibold"
              placeholder="alex@example.com"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-charcoal-350">
                Password
              </label>
              <a href="#" className="text-[10px] font-bold text-copper-500 hover:text-copper-400">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 text-sm bg-white border border-ivory-300 rounded-xl focus:border-charcoal-400 focus:outline-none placeholder:text-charcoal-250 text-charcoal-500 font-semibold"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 mt-2 bg-copper-500 hover:bg-copper-400 text-white font-extrabold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center ${
              loading ? "cursor-not-allowed opacity-80" : "cursor-pointer hover:scale-[1.01]"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2 text-xs">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        {/* Bottom Switch link */}
        <p className="text-xs font-semibold text-charcoal-350 text-center">
          Don't have an account?{" "}
          <Link href="/onboarding" className="text-copper-500 hover:text-copper-400 font-extrabold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
