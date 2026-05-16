"use client";

import { motion } from "framer-motion";
import { heroContent, heroStats } from "@/data/hero";
import { heroItem, heroStagger } from "@/lib/motion";
import { HeroBackground } from "./HeroBackground";
import { HeroCTA } from "./HeroCTA";
import { HeroDashboard } from "./HeroDashboard";
import { HeroStatCard } from "./HeroStatCard";

const desktopStatPositions = [
  { top: "2%", left: "-6%" },
  { top: "-2%", right: "-4%" },
  { top: "58%", left: "-6%" },
  { top: "72%", right: "-4%" },
] as const;

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-var(--brand-bar-height))] overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20 lg:min-h-[calc(100vh-var(--brand-bar-height))] lg:pb-24">
      <HeroBackground />

      <div className="container-site relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <motion.div
            className="flex max-w-2xl flex-col items-start text-left"
            variants={heroStagger}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={heroItem}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/18 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-strong backdrop-blur-sm sm:mb-6 sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {heroContent.eyebrow}
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="text-[2.25rem] font-semibold leading-[1.06] tracking-tight text-navy sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.02]"
            >
              {heroContent.headline}{" "}
              <span className="text-gradient-hero">{heroContent.headlineAccent}</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted sm:mt-8 sm:text-lg sm:leading-8"
            >
              {heroContent.description}
            </motion.p>

            <motion.div variants={heroItem}>
              <HeroCTA
                className="mt-8 sm:mt-10"
                primaryHref="/inquiry"
                secondaryHref="/careers"
                primaryLabel={heroContent.primaryCta}
                secondaryLabel={heroContent.secondaryCta}
              />
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:hidden"
            >
              {heroStats.map((stat, i) => (
                <HeroStatCard key={stat.label} stat={stat} delay={0.6 + i * 0.08} />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none lg:min-h-[580px] lg:pt-4 xl:min-h-[620px]"
          >
            <HeroDashboard />

            <motion.div
              className="pointer-events-none absolute inset-0 hidden lg:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {heroStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="pointer-events-auto absolute w-40 xl:w-44"
                  style={desktopStatPositions[i]}
                >
                  <HeroStatCard stat={stat} delay={0.7 + i * 0.1} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
