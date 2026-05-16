"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type HeroCTAProps = {
  primaryHref: string;
  secondaryHref: string;
  primaryLabel: string;
  secondaryLabel: string;
  className?: string;
};

export function HeroCTA({
  primaryHref,
  secondaryHref,
  primaryLabel,
  secondaryLabel,
  className,
}: HeroCTAProps) {
  return (
    <motion.div
      className={cn("flex flex-col gap-3 sm:flex-row sm:items-center", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link href={primaryHref} className="btn-primary group px-6 py-3.5">
          {primaryLabel}
          <ArrowRight className="inline-block h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </motion.div>
      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link href={secondaryHref} className="btn-hero-outline px-6 py-3.5">
          {secondaryLabel}
        </Link>
      </motion.div>
    </motion.div>
  );
}
