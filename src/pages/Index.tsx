import { Navigation } from "@/components/Navigation";
import { OrbitHero } from "@/components/OrbitHero";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Add skip link for accessibility
    const skipLink = document.createElement("a");
    skipLink.href = "#main-content";
    skipLink.textContent = "Skip to main content";
    skipLink.className = "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-accent focus:text-white";
    document.body.prepend(skipLink);

    // Section highlight animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes highlight {
        0%, 100% { background-color: transparent; }
        50% { background-color: hsla(var(--accent), 0.1); }
      }
      .highlight-section {
        animation: highlight 2s ease-in-out;
      }
    `;
    document.head.appendChild(style);

    return () => {
      skipLink.remove();
      style.remove();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navigation />
      
      <main id="main-content">
        <OrbitHero />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
