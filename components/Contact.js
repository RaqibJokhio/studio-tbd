"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function Contact() {
  return (
    // reducedMotion="user" lets Framer Motion drop transform animations for
    // people who ask for reduced motion. Branching the `initial` prop on
    // useReducedMotion() instead would desync SSR from the client — the server
    // renders translateY(24px) while the client expects none — and React logs a
    // hydration mismatch. Keeping `initial` static avoids that entirely.
    <MotionConfig reducedMotion="user">
      <section id="contact" className="bg-paper px-6 py-28 md:px-10 md:py-36">
        <motion.div
          className="relative border border-ink px-6 py-20 md:px-16 md:py-28"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.12em] text-muted md:left-6 md:top-6 md:text-xs">
            [04] CONTACT
          </span>

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-grotesk text-[28px] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px] md:text-[48px]">
              Have something worth building?
            </h2>

            {/* Placeholder link — no form or backend is in scope for this build.
                Point it at the real destination (or wire up a form) later. */}
            <a
              href="#"
              className="mt-10 inline-block rounded-[2px] bg-accent-indigo px-8 py-4 font-mono text-xs tracking-[0.12em] text-white transition-[transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:brightness-110 focus-visible:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:mt-12 md:text-sm"
            >
              START A PROJECT →
            </a>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
