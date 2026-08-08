"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const STATS = [
  { value: "14", label: "PROJECTS_SHIPPED" },
  { value: "12", label: "COUNTRIES" },
  { value: "4.9★", label: "CLIENT_RATING" },
];

export default function StatsStrip() {
  return (
    // reducedMotion="user" drops transform animations for people who ask for
    // reduced motion. Branching `initial` on useReducedMotion() instead would
    // desync SSR (translateY(24px)) from the client (none) and trip a React
    // hydration mismatch, so the animation props stay static.
    <MotionConfig reducedMotion="user">
      <motion.section
        id="stats"
        className="border-y border-line bg-paper"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="grid grid-cols-3 divide-x divide-line">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-3 py-10 text-center sm:px-6 sm:py-14 md:py-16"
            >
              <p className="font-grotesk text-[30px] font-medium leading-none tracking-[-0.03em] text-ink sm:text-[44px] md:text-[56px]">
                {stat.value}
              </p>
              <p className="mt-3 whitespace-nowrap font-mono text-[9px] tracking-[0.05em] text-ink-2 sm:mt-4 sm:text-[11px] md:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </MotionConfig>
  );
}
