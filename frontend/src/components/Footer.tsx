"use client";

import React from "react";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Resources",
    links: [
      { name: "Docs", href: "/docs" },
      { name: "Pricing", href: "/pricing" },
      { name: "Our story", href: "/our-story" },
      { name: "Blog", href: "#" }
    ]
  },
  {
    title: "Compare",
    links: [
      { name: "vs ChatGPT", href: "#" },
      { name: "vs Claude", href: "#" },
      { name: "vs YCombinator Library", href: "#" }
    ]
  },
  {
    title: "Community",
    links: [
      { name: "Twitter / X", href: "#" },
      { name: "Discord Server", href: "#" },
      { name: "Indie Hackers", href: "#" }
    ]
  },
  {
    title: "Account",
    links: [
      { name: "Sign in", href: "/signin" },
      { name: "Sign up", href: "/onboarding" },
      { name: "Enterprise Portal", href: "#" }
    ]
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Data Security Policy", href: "#" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-ivory-100 border-t border-ivory-300 py-16 px-6 relative z-25">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {COLUMNS.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-charcoal-500">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      href={link.href}
                      className="text-xs md:text-sm font-semibold text-charcoal-350 hover:text-copper-500 transition-colors cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom Block */}
        <div className="mt-16 pt-8 border-t border-ivory-300/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 240 50"
              className="h-7 text-charcoal-500 fill-current"
            >
              <circle cx="25" cy="25" r="16" className="fill-copper-500" />
              <path d="M25 13 C 28 20, 20 28, 25 37" stroke="#ffffff" strokeWidth="3" fill="none" />
              <text x="52" y="34" fontSize="22" fontWeight="800" letterSpacing="-0.5" className="fill-charcoal-500">
                ai cofounder
              </text>
            </svg>
          </div>
          <p className="text-[11px] font-semibold text-charcoal-300">
            © {new Date().getFullYear()} aicofounder.com. All rights reserved. Made for indie hackers.
          </p>
        </div>
      </div>
    </footer>
  );
}
