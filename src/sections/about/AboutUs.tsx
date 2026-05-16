"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutUs() {
  return (
    <section id="about" className="section-spacing relative bg-background">
      <div className="container-site">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <SectionHeading title="About Us" description="We deliver enterprise-grade strategic communications and campaign execution, combining data intelligence, ground operations, and training frameworks to win at scale." align="center" className="mx-auto" />
        </motion.div>

        <div className="mt-8 max-w-3xl mx-auto text-center text-foreground-muted leading-relaxed">
          <p className="mb-6">Open Mind Communications partners with leaders and organizations to design evidence-driven political strategies that produce measurable outcomes. Our approach blends field operations, analytics, and stakeholder engagement to optimize voter outreach and resource allocation.</p>
          <p className="mb-6">We prioritize operational rigor, transparent measurement, and adaptive planning—ensuring programs are resilient across diverse constituencies and electoral contexts.</p>
          <p>Our teams are trained to deliver high-impact field mobilization, civic engagement, and targeted messaging with a focus on sustainable results and ethical practices.</p>
        </div>
      </div>
    </section>
  );
}
