"use client";

import CountUp from "react-countup";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { HeroStat } from "@/data/hero";
import { cn } from "@/lib/utils";

type HeroStatCardProps = {
  stat: HeroStat;
  className?: string;
  delay?: number;
};

export function HeroStatCard({ stat, className, delay = 0 }: HeroStatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "glass-surface group rounded-xl p-4 shadow-premium sm:p-5",
        "border border-white/60 transition-shadow duration-300",
        "hover:border-cyan-500/20 hover:shadow-premium-lg",
        className,
      )}
    >
      <motion.div
        className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/15 to-sky-500/10 text-accent-strong"
        whileHover={{ scale: 1.05 }}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </motion.div>
      <p className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
        {isInView ? (
          <CountUp
            end={stat.value}
            duration={2}
            separator=","
            suffix={stat.suffix}
            prefix={stat.prefix}
          />
        ) : (
          <span>0{stat.suffix}</span>
        )}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-foreground-muted">
        {stat.label}
      </p>
    </motion.div>
  );
}
