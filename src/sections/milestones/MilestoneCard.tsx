"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import type { MilestoneStat } from "@/data/milestones";
import { cn } from "@/lib/utils";

type MilestoneCardProps = {
  stat: MilestoneStat;
  index: number;
};

export function MilestoneCard({ stat, index }: MilestoneCardProps) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className="relative text-center"
    >
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-2xl"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
        aria-hidden
      />

      <motion.div
        className={cn(
          "relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl",
          "border border-white/50 bg-white/40 text-accent-strong shadow-premium backdrop-blur-sm",
        )}
        whileHover={{ scale: 1.06 }}
      >
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </motion.div>

      <p className="text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-6xl">
        <AnimatedCounter
          end={stat.value}
          suffix={stat.suffix}
          prefix={stat.prefix}
          separator=","
        />
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-wider text-foreground-muted sm:text-base">
        {stat.label}
      </p>
    </motion.div>
  );
}
