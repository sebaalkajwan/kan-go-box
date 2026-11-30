import HeroSection from '../components/HeroSection/HeroSection';
import AboutSection from '../components/AboutSection/AboutSection';
import ServicesSection from '../components/ServicesSection/ServicesSection';
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection';

export default function HomePage() {
  return (
    <div className="w-full bg-surface/40 font-sans">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
    </div>
  );
}