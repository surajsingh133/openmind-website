"use client";

import { motion } from "framer-motion";

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(6,182,212,0.12),transparent_55%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_50%,rgba(2,132,199,0.08),transparent_60%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
      <div className="hero-grid-overlay absolute inset-0 opacity-60" />
      <motion.div
        className="hero-blob absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl sm:h-96 sm:w-96"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="hero-blob-alt absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl sm:h-80 sm:w-80"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.15 }}
      />
      <motion.div
        className="hero-blob absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
    </div>
  );
}
