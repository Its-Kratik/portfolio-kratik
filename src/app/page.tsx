import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { CredentialsSection } from "@/components/credentials-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <div className="bg-engineering-grid relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
