"use client";

import { motion } from "framer-motion";
import type { ExecutionStep } from "@/data/execution";
import { cn } from "@/lib/utils";

type TimelineStepProps = {
  step: ExecutionStep;
  index: number;
  isLast: boolean;
  orientation: "horizontal" | "vertical";
};

export function TimelineStep({
  step,
  index,
  isLast,
  orientation,
}: TimelineStepProps) {
  const Icon = step.icon;
  const isHorizontal = orientation === "horizontal";

  return (
    <motion.li
      initial={{ opacity: 0, y: isHorizontal ? 20 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative flex",
        isHorizontal
          ? "min-w-0 flex-1 flex-col items-center"
          : "flex-row gap-5 pb-10 last:pb-0",
      )}
    >
      {!isHorizontal && !isLast && (
        <motion.div
          className="absolute left-[1.6875rem] top-14 bottom-0 w-px bg-gradient-to-b from-accent/60 via-accent-strong/40 to-transparent"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
          style={{ transformOrigin: "top" }}
          aria-hidden
        />
      )}

      <motion.div
        className={cn(
          "relative z-10 flex shrink-0 items-center justify-center rounded-2xl",
          "border border-white/70 bg-white/80 shadow-premium backdrop-blur-sm",
          isHorizontal ? "h-14 w-14" : "h-14 w-14",
        )}
        whileHover={{ scale: 1.06, boxShadow: "0 12px 32px rgba(6,182,212,0.15)" }}
      >
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-accent-strong to-accent text-[10px] font-bold text-white">
          {step.step}
        </span>
        <Icon className="h-6 w-6 text-accent-strong" strokeWidth={1.75} />
      </motion.div>

      <motion.div
        className={cn(isHorizontal ? "mt-4 text-center" : "flex-1 pt-2")}
      >
        <h3 className="text-sm font-semibold text-navy sm:text-base">
          {step.title}
        </h3>
      </motion.div>

    </motion.li>
  );
}
