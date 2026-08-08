"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { WORDMARK } from "@/lib/brand";

const NAV_LINKS = [
  { label: "WORK", href: "#work" },
  { label: "SERVICES", href: "#capabilities" },
  { label: "STUDIO", href: "#process" },
];

// Shared keyboard-focus treatment. Focus rings are required for keyboard users
// and must never be removed without a replacement.
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-indigo";

// Three.js must never run during SSR.
const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_center,var(--hero-1)_0%,var(--hero-2)_45%,var(--hero-3)_100%)]"
    >
      {/* Full-bleed canvas layer, behind everything. Purely decorative, so it
          is hidden from assistive tech — there is no information in it. */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Hero3D />
      </div>

      {/* Overlay: transparent to the pointer except on real controls */}
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col px-6 md:px-10">
        <header className="flex items-center justify-between py-6">
          <a
            href="#hero"
            className={`pointer-events-auto flex items-center gap-2.5 ${FOCUS}`}
          >
            <span
              aria-hidden="true"
              className="block h-3 w-3 bg-[linear-gradient(120deg,var(--accent-indigo),var(--accent-cyan),var(--accent-violet))]"
            />
            <span className="font-mono text-sm font-medium tracking-[0.12em] text-ink">
              {WORDMARK}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`pointer-events-auto font-mono text-xs tracking-[0.12em] text-ink-2 transition-colors duration-300 hover:text-ink ${FOCUS}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`pointer-events-auto rounded-full bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-white transition-opacity duration-300 hover:opacity-85 ${FOCUS}`}
            >
              START →
            </a>
          </nav>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className={`pointer-events-auto border border-line px-4 py-2 font-mono text-xs tracking-[0.12em] text-ink md:hidden ${FOCUS}`}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </header>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Primary"
            className="pointer-events-auto flex flex-col gap-4 border-t border-line py-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`w-fit font-mono text-xs tracking-[0.12em] text-ink-2 ${FOCUS}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className={`w-fit rounded-full bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-white ${FOCUS}`}
            >
              START →
            </a>
          </nav>
        )}

        <div className="flex flex-1 items-center">
          <div className="max-w-3xl py-16">
            {/* Braces required: a bare `//` in JSX children is parsed as a
                comment by lint tooling (react/jsx-no-comment-textnodes). */}
            <p className="accent-gradient font-mono text-xs font-medium tracking-[0.12em]">
              {"// DIGITAL PRODUCT STUDIO"}
            </p>

            <h1 className="mt-6 font-grotesk text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px] md:text-[48px] lg:text-[56px]">
              We engineer software, AI &amp; systems that{" "}
              <span className="accent-gradient">ship.</span>
            </h1>

            <p className="mt-7 font-mono text-xs tracking-[0.12em] text-ink-2 sm:text-sm">
              AI · WEB · SOFTWARE · MARKETING
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 pb-6">
          <span className="font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
            FIG.01 — SYSTEM LATTICE · REAL-TIME WEBGL
          </span>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
            GPU · 60 FPS
          </span>
        </div>
      </div>
    </section>
  );
}
