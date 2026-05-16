import { MainLayout } from "@/components/layout/MainLayout";
import { ExecutionModel } from "@/sections/execution";
import { Hero } from "@/sections/hero";
import { Milestones } from "@/sections/milestones";
import { Resources } from "@/sections/resources";
import { Services } from "@/sections/services";
import { Team } from "@/sections/team";

export default function Home() {
  return (
    <MainLayout className="bg-gradient-hero">
      <Hero />
      <Services />
      <Milestones />
      <ExecutionModel />
      <Team />
      <Resources />
    </MainLayout>
  );
}
