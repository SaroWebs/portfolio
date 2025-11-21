import { AboutSection } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/Projects";
import { SkillsSection } from "@/components/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
