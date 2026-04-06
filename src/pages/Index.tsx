import { LangProvider } from "@/contexts/LangContext";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import DebutFilmSection from "@/components/DebutFilmSection";
import ShortFilmsSection from "@/components/ShortFilmsSection";
import PressAwardsSection from "@/components/PressAwardsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <LangProvider>
      <main className="bg-background">
        <Navbar />
        <HeroSection />
        <DebutFilmSection />
        <ShortFilmsSection />
        <PressAwardsSection />
        <AboutSection />
        <ContactSection />
        <ScrollToTop />
      </main>
    </LangProvider>
  );
};

export default Index;
