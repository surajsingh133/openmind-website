"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamContent, teamMembers } from "@/data/team";
import { TeamCard } from "./TeamCard";

export function Team() {
  return (
    <section
      id="team"
      className="section-spacing relative overflow-hidden bg-background"
    >
      <motion.div
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
        aria-hidden
      />

      <div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            title={teamContent.title}
            description={teamContent.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:mt-16 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
