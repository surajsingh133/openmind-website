import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-surface shadow-premium rounded-xl p-6 sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
