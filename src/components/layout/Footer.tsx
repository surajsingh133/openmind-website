"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { footerContent, footerNav, footerSocial } from "@/data/footer";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const socialIcons = [Share2, Globe, Share2, Globe] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-gradient-to-b from-background-elevated to-background-muted">
      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden
      />

      <motion.div className="container-site section-spacing-sm pb-8 pt-12 sm:pt-14 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-accent-strong text-sm font-bold text-white shadow-premium">
                OM
              </div>
              <div>
                <p className="text-sm font-semibold text-navy group-hover:text-accent-strong transition-colors">
                  {siteConfig.shortName}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-foreground-subtle">
                  Political Consulting
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground-muted">
              {footerContent.description}
            </p>
            <p className="mt-4 text-sm font-medium italic text-accent-strong">
              {footerContent.tagline}
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-navy">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted transition-colors hover:text-accent-strong"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-navy">
              Contact
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={`mailto:${footerContent.email}`}
                  className="flex items-start gap-3 text-sm text-foreground-muted transition-colors hover:text-accent-strong"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {footerContent.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${footerContent.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-3 text-sm text-foreground-muted transition-colors hover:text-accent-strong"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {footerContent.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {footerContent.address.line1}
                  <br />
                  {footerContent.address.line2}
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-navy">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {footerSocial.map((social, index) => {
                const Icon = socialIcons[index] ?? Share2;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      "border border-slate-200/80 bg-white/70 text-foreground-muted",
                      "transition-colors hover:border-cyan-500/30 hover:text-accent-strong hover:shadow-premium",
                    )}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-foreground-subtle">
              Follow us for campaign insights and organizational updates.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/60 pt-8 sm:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-center text-xs text-foreground-subtle sm:text-left">
            {footerContent.copyright}
          </p>
          <div className="text-center text-xs text-foreground-muted">
            <div>{siteConfig.name}</div>
            <div className="mt-1">CIN: U70200UW2026PTC251025</div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
