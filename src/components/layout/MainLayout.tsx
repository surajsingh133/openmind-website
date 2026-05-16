import { Footer } from "@/components/layout/Footer";
import { StickyBrandBar } from "@/components/layout/StickyBrandBar";
import { cn } from "@/lib/utils";

type MainLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

export function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div className={cn("flex min-h-screen flex-col bg-background", className)}>
      <StickyBrandBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
