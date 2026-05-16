"use client";

import { motion } from "framer-motion";
import { Activity, Target, TrendingUp } from "lucide-react";
import { dashboardMetrics } from "@/data/hero";
import { floatY, floatYSlow, scaleIn } from "@/lib/motion";

const chartBars = [42, 68, 55, 82, 71, 94, 78, 88];

function MiniBarChart() {
  return (
    <svg
      viewBox="0 0 200 80"
      className="h-full w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {chartBars.map((h, i) => (
        <motion.rect
          key={i}
          x={i * 24 + 4}
          width={16}
          rx={4}
          fill="url(#barGrad)"
          initial={{ height: 0, y: 80 }}
          animate={{ height: h, y: 80 - h }}
          transition={{
            duration: 0.8,
            delay: 0.4 + i * 0.06,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      ))}
    </svg>
  );
}

function SentimentLine() {
  const linePath = "M10,55 L40,48 L70,52 L100,35 L130,40 L160,22 L190,28";
  const areaPath = `${linePath} L190,60 L10,60 Z`;

  return (
    <svg viewBox="0 0 200 60" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill="url(#lineGrad)"
        fillOpacity={0.08}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="url(#lineGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
    </svg>
  );
}

export function HeroDashboard() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-lg lg:max-w-none"
      variants={scaleIn}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        variants={floatY}
        initial="initial"
        animate="animate"
        className="glass-surface relative overflow-hidden rounded-2xl border border-white/70 p-5 shadow-premium-lg sm:p-6"
      >
        <motion.div
          className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <motion.div
          className="absolute -left-16 top-1/2 hidden h-28 w-44 -translate-y-1/2 rounded-xl border border-white/60 bg-white/70 p-3 shadow-premium backdrop-blur-md md:block"
          variants={floatYSlow}
          initial="initial"
          animate="animate"
        >
          <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-muted">
            Live booths
          </p>
          <p className="mt-1 text-xl font-semibold text-navy">12,847</p>
          <p className="mt-0.5 text-xs text-accent-strong">↑ 3.2% today</p>
        </motion.div>

        <motion.div className="mb-5 flex items-start justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-strong">
              Campaign Command
            </p>
            <h3 className="mt-1 text-lg font-semibold text-navy sm:text-xl">
              Strategic Analytics
            </h3>
          </motion.div>
          <motion.div
            className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </motion.div>
        </motion.div>

        <motion.div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
          {dashboardMetrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              className="rounded-lg border border-slate-200/80 bg-white/60 p-2.5 sm:p-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08 }}
              whileHover={{ y: -2 }}
            >
              <p className="text-[10px] font-medium text-foreground-muted sm:text-xs">
                {metric.label}
              </p>
              <p className="mt-1 text-lg font-semibold text-navy sm:text-xl">
                {metric.value}%
              </p>
              <p className="text-[10px] font-medium text-accent-strong sm:text-xs">
                {metric.trend}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="grid gap-3 sm:grid-cols-2">
          <motion.div
            className="rounded-xl border border-slate-200/80 bg-white/50 p-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-foreground-muted">
              <TrendingUp className="h-3.5 w-3.5 text-accent" />
              Voter analytics
            </div>
            <motion.div className="h-16 sm:h-20">
              <MiniBarChart />
            </motion.div>
          </motion.div>
          <motion.div
            className="rounded-xl border border-slate-200/80 bg-white/50 p-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-foreground-muted">
              <Activity className="h-3.5 w-3.5 text-accent" />
              Sentiment trend
            </div>
            <motion.div className="h-16 sm:h-20">
              <SentimentLine />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-4 rounded-xl border border-slate-200/80 bg-gradient-to-r from-slate-50/90 to-cyan-50/40 p-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-medium text-foreground-muted">
              <Target className="h-3.5 w-3.5 text-accent-strong" />
              Strategic execution
            </span>
            <span className="text-xs font-semibold text-navy">On track</span>
          </div>
          <motion.div
            className="h-2 overflow-hidden rounded-full bg-slate-200/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent-strong to-accent"
              initial={{ width: 0 }}
              animate={{ width: "91%" }}
              transition={{ duration: 1.2, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>
          <div className="mt-2 flex justify-between text-[10px] text-foreground-subtle sm:text-xs">
            <span>Ground ops</span>
            <span>91% complete</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
