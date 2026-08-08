"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const FEATURED = {
  slot: "SCREENSHOT_01",
  title: "Novela Organics",
  description:
    "Full e-commerce platform — checkout to admin — for a skincare brand.",
  tags: "REACT · NODE · SUPABASE",
};

const SECONDARY = [
  {
    slot: "SCREENSHOT_02",
    title: "DataSense AI",
    description: "Query a spreadsheet in plain English.",
    tags: "FASTAPI · LLM",
  },
  {
    slot: "SCREENSHOT_03",
    title: "Codexa",
    description: "Agents that plan, write, review, debug.",
    tags: "LANGGRAPH · GROQ",
  },
];

// Cards are links so they are keyboard reachable. Border colour and arrow nudge
// share one easing, and focus-visible mirrors hover so keyboard users get the
// same affordance.
const CARD =
  "group block border border-line transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent-indigo focus-visible:border-accent-indigo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-indigo";
const ARROW =
  "font-mono text-lg leading-none text-accent-indigo transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Reserved space for real project imagery — intentionally empty for now. */
function ImageSlot({ label, aspect }) {
  return (
    <div
      className={`flex items-center justify-center border border-line bg-hero-1/40 ${aspect}`}
    >
      <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
        {label}
      </span>
    </div>
  );
}

export default function SelectedWork() {
  return (
    // See StatsStrip: static animation props + reducedMotion="user" keeps SSR
    // and client markup identical while still honouring the user's preference.
    <MotionConfig reducedMotion="user">
      <section id="work" className="bg-paper px-6 py-28 md:px-10 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-mono text-xs tracking-[0.12em] text-accent-indigo">
            [02] SELECTED_WORK
          </p>
          <h2 className="mt-5 max-w-2xl font-grotesk text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px] md:text-[46px]">
            Proof, not promises.
          </h2>
        </motion.div>

        <motion.div
          className="mt-14 md:mt-20"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* href is a placeholder until real case-study pages exist. */}
          <motion.a
            href="#work"
            variants={card}
            className={`${CARD} p-5 md:p-7`}
            aria-label={`${FEATURED.title} — ${FEATURED.description}`}
          >
            <ImageSlot label={FEATURED.slot} aspect="aspect-[21/9]" />
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-grotesk text-xl font-medium tracking-[-0.01em] text-ink md:text-2xl">
                  {FEATURED.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-2">
                  {FEATURED.description}
                </p>
                <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
                  {FEATURED.tags}
                </p>
              </div>
              <span aria-hidden="true" className={`${ARROW} shrink-0`}>
                →
              </span>
            </div>
          </motion.a>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECONDARY.map((project) => (
              <motion.a
                key={project.title}
                href="#work"
                variants={card}
                className={`${CARD} p-5 md:p-7`}
                aria-label={`${project.title} — ${project.description}`}
              >
                <ImageSlot label={project.slot} aspect="aspect-[4/3]" />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-grotesk text-lg font-medium tracking-[-0.01em] text-ink md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">
                      {project.description}
                    </p>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-muted sm:text-xs">
                      {project.tags}
                    </p>
                  </div>
                  <span aria-hidden="true" className={`${ARROW} shrink-0`}>
                    →
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
