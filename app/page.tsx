import HeroSection from "@/features/home/HeroSection";

import AboutSection from "@/features/about/AboutSection";

import ProjectsSection from "@/features/projects/ProjectsSection";

import ServicesSection from "@/features/services/ServicesSection";

import SpotifyPreview from "@/features/home/SpotifyPreview";
import ContactSection from "@/features/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <AboutSection />

      <ProjectsSection />

      <ServicesSection />

      <SpotifyPreview />
      <ContactSection />
    </>
  );
}