"use client";

import { motion } from "framer-motion";
import { heroStats } from "@/data/hero";
import { HeroBackground } from "./HeroBackground";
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
        {/* Centered visual hero only — no branding text in this section */}
        <div className="mx-auto flex w-full max-w-3xl items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative w-full max-w-lg lg:max-w-none lg:min-h-[580px] lg:pt-4 xl:min-h-[620px]"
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
                  <HeroStatCard stat={stat} delay={0.5 + i * 0.08} />
                </motion.div>
              ))}
            </motion.div>

            {/* Mobile stat grid below the visual for small screens */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:hidden">
              {heroStats.map((stat) => (
                <HeroStatCard key={stat.label} stat={stat} delay={0.2} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
