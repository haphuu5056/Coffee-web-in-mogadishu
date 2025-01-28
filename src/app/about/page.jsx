import { MissionVisionSection } from "@/components/about/MissionVisionSection";
import { OurTeam } from "@/components/about/OurTeam";
import Newsletter from "@/components/home/Newsletter";
import { Hero } from "@/components/about/Hero";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 2xl:px-4 ">
        <Hero />
        <MissionVisionSection />
        <OurTeam />
        <Newsletter />
      </main>
    </div>
  );
}
