import AboutSection from "@/components/portfolio/AboutSection";
import AmbientBackground from "@/components/portfolio/AmbientBackground";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import Header from "@/components/portfolio/Header";
import HeroSection from "@/components/portfolio/HeroSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ResumeSection from "@/components/portfolio/ResumeSection";
import ServicesSection from "@/components/portfolio/ServicesSection";

export default function Home() {
  return (
    <>
      <AmbientBackground />

      <div className="relative z-10">
        <Header />

        <main>
          <HeroSection />
          <ServicesSection />
          <ProjectsSection />
          <ResumeSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}