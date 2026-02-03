import Header from "@/components/Header";
import { HeroSection } from "@/components/Hero";
import { ServicesSection } from "@/components/services";
import { ProjectsSection } from "@/components/Projects";
import { WhyChooseUsSection } from "@/components/WhyUS";
import { TechStackSection } from "@/components/TechStack";
import { FoundersSection } from "@/components/FounderSection";
import { CTASection } from "@/components/CTASection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <TechStackSection />
      <FoundersSection /> 
      <CTASection />
      <ContactSection />
    </div>
  );
}
  