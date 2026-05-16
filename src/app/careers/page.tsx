import type { Metadata } from "next";
import { Briefcase, MapPin } from "lucide-react";
import { CareerForm } from "@/components/forms/CareerForm";
import { MainLayout } from "@/components/layout/MainLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  careerOpportunities,
  careersPage,
} from "@/data/careers";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join ${siteConfig.shortName} — political strategy, data, and grassroots campaign roles across India.`,
};

export default function CareersPage() {
  return (
    <MainLayout>
      <PageHeader
        title={careersPage.title}
        description={careersPage.intro.description}
      />

      <section className="section-spacing-sm bg-background">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
              {careersPage.intro.title}
            </h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              We hire strategists, analysts, digital specialists, and field
              coordinators who thrive in high-stakes electoral environments.
              Growth paths are built around performance, leadership, and
              campaign outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="section-spacing-sm border-t border-slate-200/60 bg-background-muted/40">
        <div className="container-site">
          <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
            {careersPage.opportunitiesTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-foreground-muted">
            {careersPage.opportunitiesDescription}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {careerOpportunities.map((role) => (
              <article
                key={role.title}
                className="card-premium rounded-xl p-5 transition-transform hover:-translate-y-1"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/15 to-sky-500/10 text-accent-strong">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-navy">{role.title}</h3>
                <p className="mt-1 text-sm text-foreground-muted">
                  {role.department}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-accent-strong">
                  <MapPin className="h-3.5 w-3.5" />
                  {role.location}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="section-spacing bg-background">
        <div className="container-site max-w-3xl">
          <CareerForm />
        </div>
      </section>
    </MainLayout>
  );
}
