"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FormAlertProps = {
  type: "success" | "error";
  message: string;
  className?: string;
};

export function FormAlert({ type, message, className }: FormAlertProps) {
  const isSuccess = type === "success";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={message}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className={cn(
          "flex items-start gap-3 rounded-xl border p-4 text-sm",
          isSuccess
            ? "border-emerald-200/80 bg-emerald-50/90 text-emerald-800"
            : "border-red-200/80 bg-red-50/90 text-red-800",
          className,
        )}
        role="alert"
      >
        {isSuccess ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
        ) : (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
        )}
        <p>{message}</p>
      </motion.div>
    </AnimatePresence>
  );
}
