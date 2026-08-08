"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const CAPABILITIES = [
  {
    index: "01",
    title: "AI & ML",
    description: "Custom models, RAG, multi-agent systems in production.",
  },
  {
    index: "02",
    title: "Web development",
    description: "Premium sites and full e-commerce — design to deploy.",
  },
  {
    index: "03",
    title: "Software",
    description: "Dashboards, APIs, and internal tools teams rely on.",
  },
  {
    index: "04",
    title: "Digital marketing",
    description: "Campaigns engineered around measurable revenue.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Capabilities() {
  return (
    // See StatsStrip: static animation props + reducedMotion="user" keeps SSR
    // and client markup identical while still honouring the user's preference.
    <MotionConfig reducedMotion="user">
      <section
        id="capabilities"
        className="bg-paper px-6 py-28 md:px-10 md:py-36"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-mono text-xs tracking-[0.12em] text-accent-indigo">
            [01] CAPABILITIES
          </p>
          <h2 className="mt-5 max-w-2xl font-grotesk text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px] md:text-[46px]">
            Four disciplines. One standard.
          </h2>
        </motion.div>

        {/* Shared-border frame: the wrapper supplies top + left, each cell
            supplies bottom + right, so no hairline is ever drawn twice — and it
            holds up in both the 1-column and 2-column layouts. */}
        <motion.div
          className="mt-14 grid grid-cols-1 border-t border-l border-line md:mt-20 md:grid-cols-2"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {CAPABILITIES.map((capability) => (
            <div
              key={capability.index}
              className="border-r border-b border-line p-8 md:p-10 lg:p-12"
            >
              {/* The cell borders stay put; only the contents rise, so the
                  frame never tears mid-animation. */}
              <motion.div variants={item}>
                <span className="font-mono text-xs tracking-[0.12em] text-accent-indigo">
                  {capability.index}
                </span>
                <h3 className="mt-6 font-grotesk text-xl font-medium tracking-[-0.01em] text-ink md:text-2xl">
                  {capability.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-2">
                  {capability.description}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
