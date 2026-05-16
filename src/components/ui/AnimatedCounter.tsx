"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  separator?: string;
};

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2.5,
  className,
  separator = ",",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref} className={cn(className)}>
      {isInView ? (
        <CountUp
          end={end}
          duration={duration}
          separator={separator}
          suffix={suffix}
          prefix={prefix}
        />
      ) : (
        `0${suffix}`
      )}
    </span>
  );
}
