import { MainLayout } from "@/components/layout/MainLayout";
import { ExecutionModel } from "@/sections/execution";
import { Hero } from "@/sections/hero";
import { Milestones } from "@/sections/milestones";
import { Resources } from "@/sections/resources";
import { Services } from "@/sections/services";
import { Team } from "@/sections/team";
import { CampaignGallery } from "@/sections/gallery/CampaignGallery";
import { AboutUs } from "@/sections/about/AboutUs";

export default function Home() {
  return (
    <MainLayout className="bg-gradient-hero">
      <Hero />
      <CampaignGallery />
      <Milestones />
      <AboutUs />
      <Services />
      <ExecutionModel />
      {/* Why Choose Us placeholder */}
      <Team />
      <Resources />
      {/* Careers CTA — Footer will include the CTA area */}
    </MainLayout>
  );
}
