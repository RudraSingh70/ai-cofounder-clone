"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(localStorage.getItem("cofounder_token"));
    }
  }, []);

  const handleSignOut = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("cofounder_token");
      setToken(null);
      window.location.reload();
    }
  };

  return (
    <header className="relative z-50">
      <nav className="fixed top-0 left-0 w-full text-charcoal-500 z-50 transition-all duration-300 bg-ivory-200/90 backdrop-blur-md border-b border-ivory-300/40">
        <div className="w-full mx-auto px-4 lg:px-16 py-3.5 lg:py-5 flex justify-between lg:grid lg:grid-cols-3 items-center">
          {/* Logo */}
          <Link aria-label="aicofounder.com home" href="/" className="flex items-center gap-2 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 240 50"
              className="h-8 lg:h-10 text-charcoal-500 fill-current"
            >
              <circle cx="25" cy="25" r="16" className="fill-copper-500" />
              <path d="M25 13 C 28 20, 20 28, 25 37" stroke="#ffffff" strokeWidth="3" fill="none" />
              <text x="52" y="34" fontSize="22" fontWeight="800" letterSpacing="-0.5" className="fill-charcoal-500">
                ai cofounder
              </text>
            </svg>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex justify-center items-center gap-8">
            <Link className="font-medium text-charcoal-400 hover:text-copper-500 transition-colors cursor-pointer" href="/pricing">
              Pricing
            </Link>
            <Link className="font-medium text-charcoal-400 hover:text-copper-500 transition-colors cursor-pointer" href="/docs">
              Docs
            </Link>
            <Link className="font-medium text-charcoal-400 hover:text-copper-500 transition-colors cursor-pointer" href="/our-story">
              Our story
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex justify-end items-center gap-4">
            {token ? (
              <button
                onClick={handleSignOut}
                className="px-5 py-2 font-medium text-charcoal-500 bg-transparent hover:bg-ivory-250 border border-charcoal-200 rounded-lg transition duration-200 ease-in-out cursor-pointer"
              >
                Sign out
              </button>
            ) : (
              <>
                <Link
                  className="px-5 py-2 font-medium text-charcoal-500 bg-transparent hover:bg-ivory-250 border border-charcoal-200 rounded-lg transition duration-200 ease-in-out cursor-pointer"
                  href="/signin"
                >
                  Sign in
                </Link>
                <Link
                  className="px-5 py-2 font-medium text-white bg-charcoal-450 hover:bg-charcoal-500 rounded-lg transition duration-200 ease-in-out shadow-sm cursor-pointer"
                  href="/onboarding"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Actions & Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            {token ? (
              <button
                onClick={handleSignOut}
                className="px-3 py-1.5 text-xs font-semibold text-charcoal-500 border border-charcoal-200 rounded-md bg-transparent cursor-pointer"
              >
                Sign out
              </button>
            ) : (
              <>
                <Link
                  className="px-3 py-1.5 text-xs font-semibold text-charcoal-500 border border-charcoal-200 rounded-md bg-transparent cursor-pointer"
                  href="/signin"
                >
                  Sign in
                </Link>
                <Link
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-charcoal-450 rounded-md cursor-pointer"
                  href="/onboarding"
                >
                  Sign up
                </Link>
              </>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-8 h-8 flex items-center justify-center text-charcoal-400 hover:text-charcoal-500 focus:outline-none cursor-pointer"
              aria-label="Open navigation"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 32 32"
                style={{ transform: "scaleX(-1)" }}
              >
                <path d="M26 16a1 1 0 0 1-1 1H5a1 1 0 0 1 0-2h20a1 1 0 0 1 1 1ZM5 9h18a1 1 0 1 0 0-2H5a1 1 0 0 0 0 2Zm17 14H5a1 1 0 0 0 0 2h17a1 1 0 0 0 0-2Z"></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-ivory-200 px-6 py-4 flex flex-col transition-all duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-[-10px]"
        }`}
        role="navigation"
      >
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 50 50"
              className="h-7 text-charcoal-500 fill-current"
            >
              <circle cx="25" cy="25" r="16" className="fill-copper-500" />
              <path d="M25 13 C 28 20, 20 28, 25 37" stroke="#ffffff" strokeWidth="3" fill="none" />
            </svg>
            <span className="font-bold text-charcoal-500 text-lg">ai cofounder</span>
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-charcoal-400"
            aria-label="Close navigation"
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
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <ul className="flex flex-col mt-12 gap-2 text-center">
          <li>
            <Link
              onClick={() => setIsOpen(false)}
              className="block py-4 text-2xl font-semibold text-charcoal-500 hover:text-copper-500 border-b border-ivory-300 cursor-pointer"
              href="/pricing"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              onClick={() => setIsOpen(false)}
              className="block py-4 text-2xl font-semibold text-charcoal-500 hover:text-copper-500 border-b border-ivory-300 cursor-pointer"
              href="/docs"
            >
              Docs
            </Link>
          </li>
          <li>
            <Link
              onClick={() => setIsOpen(false)}
              className="block py-4 text-2xl font-semibold text-charcoal-500 hover:text-copper-500 border-b border-ivory-300 cursor-pointer"
              href="/our-story"
            >
              Our story
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
