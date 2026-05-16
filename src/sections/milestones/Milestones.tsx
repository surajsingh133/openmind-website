"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { milestoneStats, milestonesContent } from "@/data/milestones";
import { MilestoneCard } from "./MilestoneCard";

export function Milestones() {
  return (
    <section
      id="milestones"
      className="section-spacing relative overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-50 via-cyan-50/40 to-sky-100/30"
        aria-hidden
      />
      <motion.div
        className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
        aria-hidden
      />
      <motion.div
        className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        aria-hidden
      />

      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(2,132,199,0.06) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      <motion.div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            title={milestonesContent.title}
            description={milestonesContent.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <motion.div
          className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {milestoneStats.map((stat, index) => (
            <MilestoneCard key={stat.label} stat={stat} index={index} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
