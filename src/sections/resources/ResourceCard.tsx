"use client";

import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";
import Link from "next/link";
import type { ResourceDocument } from "@/data/resources";
import { cn } from "@/lib/utils";

type ResourceCardProps = {
  document: ResourceDocument;
  index: number;
};

export function ResourceCard({ document, index }: ResourceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -5 }}
      className={cn(
        "group glass-surface flex h-full flex-col rounded-2xl border border-white/70 p-6",
        "shadow-premium transition-shadow duration-300 sm:p-7",
        "hover:border-cyan-500/25 hover:shadow-premium-lg",
      )}
    >
      <motion.div
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/10 to-cyan-500/10 text-accent-strong"
        whileHover={{ scale: 1.06, rotate: -3 }}
      >
        <FileText className="h-7 w-7 text-accent-strong" strokeWidth={1.5} />
      </motion.div>

      <h3 className="text-xl font-semibold tracking-tight text-navy">
        {document.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
        {document.description}
      </p>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
        <Link
          href={document.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-hero-outline flex flex-1 items-center justify-center gap-2 py-2.5 text-sm"
        >
          <Eye className="h-4 w-4" />
          View
        </Link>
        <Link
          href={document.href}
          download={document.fileName}
          className="btn-primary flex flex-1 items-center justify-center gap-2 py-2.5 text-sm"
        >
          <Download className="h-4 w-4" />
          Download
        </Link>
      </div>
    </motion.article>
  );
}
