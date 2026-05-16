"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

type TeamCardProps = {
  member: TeamMember;
  index: number;
};

export function TeamCard({ member, index }: TeamCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -5 }}
      className={cn(
        "group glass-surface overflow-hidden rounded-2xl border border-white/70",
        "shadow-premium transition-shadow duration-300",
        "hover:border-cyan-500/25 hover:shadow-premium-lg",
      )}
    >
      <motion.div
        className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-white to-cyan-50/80"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.35 }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(6,182,212,0.15) 0%, transparent 50%)",
          }}
          aria-hidden
        />
        <motion.div
          className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-br from-navy to-accent-strong text-white shadow-premium-lg sm:h-28 sm:w-28"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {member.initials}
          </span>
        </motion.div>
        <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-accent-strong shadow-sm backdrop-blur-sm">
          <User className="h-4 w-4" strokeWidth={2} />
        </div>
      </motion.div>
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-semibold tracking-tight text-navy sm:text-lg">
          {member.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
          {member.role}
        </p>
      </div>
    </motion.article>
  );
}
