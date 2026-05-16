"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { executionContent, executionSteps } from "@/data/execution";
import { TimelineStep } from "./TimelineStep";

export function ExecutionModel() {
  return (
    <section
      id="execution"
      className="section-spacing relative overflow-hidden bg-background-elevated"
    >
      <div
        className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
      />

      <motion.div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            title={executionContent.title}
            description={executionContent.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <motion.div
          className="mt-14 lg:mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="relative hidden lg:block">
            <motion.div
              className="absolute top-7 right-[8%] left-[8%] h-0.5 origin-left rounded-full bg-gradient-to-r from-accent/30 via-accent to-accent/30"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              aria-hidden
            />
            <ol className="relative flex items-start justify-between gap-1">
              {executionSteps.map((step, index) => (
                <TimelineStep
                  key={step.step}
                  step={step}
                  index={index}
                  isLast={index === executionSteps.length - 1}
                  orientation="horizontal"
                />
              ))}
            </ol>
          </div>

          <ol className="lg:hidden">
            {executionSteps.map((step, index) => (
              <TimelineStep
                key={step.step}
                step={step}
                index={index}
                isLast={index === executionSteps.length - 1}
                orientation="vertical"
              />
            ))}
          </ol>
        </motion.div>
      </motion.div>
    </section>
  );
}
