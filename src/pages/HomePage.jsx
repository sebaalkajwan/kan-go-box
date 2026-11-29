import AboutSection from "../components/AboutSection/AboutSection";
import ServicesSection from "../components/ServicesSection/ServicesSection";

import HeroSection from "../components/HeroSection/HeroSection";
import HowItWorksSection from "../components/HowItWorksSection/HowItWorksSection";

export default function HomePage() {
  return (
    <main className="w-full bg-[#F7F9FC]">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
    </main>
  );
}
