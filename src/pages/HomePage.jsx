import HeroSection from '../components/HeroSection/HeroSection';
import AboutSection from '../components/AboutSection/AboutSection';
import WhyChooseSection from '../components/WhyChooseSection/WhyChooseSection';
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection';

export default function HomePage() {
  return (
    <div className="w-full bg-surface/40 font-sans">
      <HeroSection />
      <AboutSection />
      <WhyChooseSection />
      <HowItWorksSection />
    </div>
  );
}