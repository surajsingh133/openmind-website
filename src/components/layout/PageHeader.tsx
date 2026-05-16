import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description: string;
  className?: string;
};

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-slate-200/60 bg-gradient-to-b from-background-elevated to-background pt-10 pb-12 sm:pt-12 sm:pb-16",
        className,
      )}
    >
      <div
        className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      />
      <div
        className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl"
        aria-hidden
      />

      <div className="container-site relative z-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-foreground-muted transition-colors hover:text-accent-strong"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
          {description}
        </p>
        <div className="mt-6 h-1 w-16 rounded-full bg-gradient-accent-bar" aria-hidden />
      </div>
    </section>
  );
}
