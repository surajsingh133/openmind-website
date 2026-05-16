"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resourceDocuments, resourcesContent } from "@/data/resources";
import { ResourceCard } from "./ResourceCard";

export function Resources() {
  return (
    <section
      id="resources"
      className="section-spacing relative overflow-hidden bg-background-muted/50"
    >
      <motion.div
        className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 9, repeat: Infinity }}
        aria-hidden
      />

      <div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            title={resourcesContent.title}
            description={resourcesContent.description}
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:gap-7">
          {resourceDocuments.map((doc, index) => (
            <ResourceCard key={doc.id} document={doc} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
