"use client";

import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SubmitButtonProps = {
  isLoading: boolean;
  children: React.ReactNode;
  className?: string;
};

export function SubmitButton({
  isLoading,
  children,
  className,
}: SubmitButtonProps) {
  return (
    <motion.button
      type="submit"
      disabled={isLoading}
      className={cn("btn-primary w-full sm:w-auto sm:min-w-[200px]", className)}
      whileHover={isLoading ? undefined : { scale: 1.02 }}
      whileTap={isLoading ? undefined : { scale: 0.98 }}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Submitting…
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}
