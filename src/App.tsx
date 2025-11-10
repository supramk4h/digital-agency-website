import { AnimatedBackground } from "./components/AnimatedBackground";
import { FuturisticNav } from "./components/FuturisticNav";
import { FuturisticHero } from "./components/FuturisticHero";
import { ServicesSection } from "./components/ServicesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { StatsSection } from "./components/StatsSection";
import { ProcessSection } from "./components/ProcessSection";
import { TeamSection } from "./components/TeamSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { FuturisticFooter } from "./components/FuturisticFooter";
import { ScrollProgress } from "./components/ScrollProgress";
import { MagneticCursor } from "./components/MagneticCursor";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white relative">
      {/* Custom Cursor */}
      <MagneticCursor />

      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Animated Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <FuturisticNav />

      {/* Sections */}
      <main className="relative z-10">
        <FuturisticHero />
        <ServicesSection />
        <PortfolioSection />
        <StatsSection />
        <ProcessSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <FuturisticFooter />
    </div>
  );
}