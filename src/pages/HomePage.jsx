import HeroSection from '../components/HeroSection/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection';

export default function HomePage() {
  return (
    <main className="w-full bg-[#F7F9FC]">
      <HeroSection />
      <HowItWorksSection />
    </main>
  );
}