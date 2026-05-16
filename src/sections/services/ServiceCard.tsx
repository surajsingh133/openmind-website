"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: ServiceCategory;
  index: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6 }}
      className={cn(
        "group glass-surface relative flex h-full flex-col overflow-hidden rounded-2xl",
        "border border-white/70 p-6 shadow-premium sm:p-7",
        "transition-shadow duration-300 hover:border-cyan-500/25 hover:shadow-premium-lg",
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-strong via-accent to-sky-400",
          "scale-x-0 transition-transform duration-500 group-hover:scale-x-100",
        )}
        aria-hidden
      />

      <motion.div
        className={cn(
          "mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-accent-strong",
          service.accent,
        )}
        whileHover={{ scale: 1.08, rotate: 3 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
      >
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </motion.div>

      <h3 className="text-xl font-semibold tracking-tight text-navy">
        {service.title}
      </h3>

      <ul className="mt-5 flex flex-1 flex-col gap-2.5">
        {service.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft/80 text-accent-strong">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
