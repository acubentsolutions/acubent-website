import { HeroSection, TrustSection } from "@/components/sections/hero";
import { TechStackSection } from "@/components/sections/tech-stack";
import {
  IntroSection,
  ServicesSection,
  IndustriesSection,
  ProcessSection,
  CaseStudiesSection,
  AICapabilitiesSection,
  WhyAcubentSection,
  StatisticsSection,
  TestimonialsSection,
  FAQSection,
  HomeCTASection,
} from "@/components/sections/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <TechStackSection />
      <IntroSection />
      <ServicesSection />
      <IndustriesSection />
      <ProcessSection />
      <CaseStudiesSection />
      <AICapabilitiesSection />
      <WhyAcubentSection />
      <StatisticsSection />
      <TestimonialsSection />
      <FAQSection />
      <HomeCTASection />
    </>
  );
}
