"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const STEPS = [
  { index: "01", name: "Discover", description: "Scope, goals, constraints." },
  { index: "02", name: "Design", description: "Architecture and interface." },
  { index: "03", name: "Build", description: "Engineered and tested." },
  { index: "04", name: "Ship & grow", description: "Launch, measure, iterate." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Process() {
  return (
    // See StatsStrip: static animation props + reducedMotion="user" keeps SSR
    // and client markup identical while still honouring the user's preference.
    <MotionConfig reducedMotion="user">
      <section id="process" className="bg-paper px-6 py-28 md:px-10 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-mono text-xs tracking-[0.12em] text-accent-indigo">
            [03] PROCESS
          </p>
          <h2 className="mt-5 max-w-2xl font-grotesk text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px] md:text-[46px]">
            No chaos. Ever.
          </h2>
        </motion.div>

        {/* Same shared-border frame as Capabilities: wrapper draws top + left,
            each cell draws bottom + right, so no hairline is ever doubled. */}
        <motion.div
          className="mt-14 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 md:mt-20 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {STEPS.map((step) => (
            <div
              key={step.index}
              className="border-r border-b border-line p-8 md:p-10"
            >
              {/* Borders stay fixed; only contents rise, so the frame never
                  tears mid-animation. */}
              <motion.div variants={item}>
                <span className="font-mono text-xs tracking-[0.12em] text-accent-indigo">
                  {step.index}
                </span>
                <h3 className="mt-6 font-grotesk text-xl font-medium tracking-[-0.01em] text-ink md:text-2xl">
                  {step.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
