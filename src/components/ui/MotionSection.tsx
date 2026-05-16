"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MotionSectionProps = HTMLMotionProps<"section">;

export function MotionSection({
  className,
  variants = fadeInUp,
  initial = "hidden",
  whileInView = "visible",
  viewport = viewportOnce,
  ...props
}: MotionSectionProps) {
  return (
    <motion.section
      className={cn(className)}
      variants={variants}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      {...props}
    />
  );
}
