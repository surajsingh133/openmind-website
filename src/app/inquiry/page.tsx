import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MainLayout } from "@/components/layout/MainLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { inquiryPage } from "@/data/inquiry";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Inquiry",
  description: `Contact ${siteConfig.shortName} for political consulting, campaign strategy, and execution support.`,
};

export default function InquiryPage() {
  return (
    <MainLayout>
      <PageHeader
        title={inquiryPage.title}
        description={inquiryPage.intro.description}
      />

      <section className="section-spacing bg-background">
        <div className="container-site">
          <InquiryForm />
        </div>
      </section>
    </MainLayout>
  );
}
