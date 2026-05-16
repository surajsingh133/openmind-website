"use client";

import Link from "next/link";
import { siteConfig } from "@/data/site";

export function StickyBrandBar() {
  const primary = "OPEN MIND";
  const secondary = "COMMUNICATIONS";

  return (
    <header className="site-brand-bar sticky top-0 z-50 w-full shrink-0 border-b border-slate-200/90 bg-white/95 shadow-[0_1px_0_rgba(11,31,58,0.04)] backdrop-blur-sm">
      <div className="container-site flex h-full min-h-12 items-center py-2 sm:min-h-14 sm:py-0">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-4"
          aria-label={`${siteConfig.shortName} home`}
        >
          {/* Logo image (compact) */}
          <img
            src="/images/logos/openmind-logo.png"
            alt="Open Mind logo"
            className="h-8 w-auto object-contain sm:h-9"
            aria-hidden={false}
          />
          {/* Optional subtle accent (thin cyan bar) - visible on sm+ */}
          <span
            className="brand-accent-bar hidden sm:inline-block h-9 w-0.75 shrink-0 rounded-full bg-accent-strong/90"
            aria-hidden
          />

          <span className="min-w-0 text-left flex flex-col justify-center">
            <span className="navbar-brand-main block truncate leading-tight">
              {primary}
            </span>
            <span className="navbar-brand-sub mt-0.5 block truncate leading-snug">
              {secondary}
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
