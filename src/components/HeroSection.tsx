import { useLang } from "@/contexts/LangContext";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  const { t, lang, setLang } = useLang();

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />

      {/* Nav is now in Navbar.tsx */}

      {/* Hero content — massive name like Fernando Tábora */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8">
        <div className="text-center">
          <h1 className="font-heading text-[clamp(4rem,15vw,12rem)] font-bold leading-[0.85] tracking-tight text-foreground opacity-0 animate-fade-up animation-delay-200">
            MASSIMO
          </h1>
          <p className="mt-4 font-body text-[clamp(0.7rem,1.2vw,1rem)] uppercase tracking-[0.4em] text-foreground/50 opacity-0 animate-fade-up animation-delay-400">
            {t("hero.subtitle")}
          </p>
          <h1 className="mt-2 font-heading text-[clamp(4rem,15vw,12rem)] font-bold leading-[0.85] tracking-tight text-foreground opacity-0 animate-fade-up animation-delay-600">
            NARDIN
          </h1>
        </div>

        {/* Scroll indicator */}
        <a
          href="#work"
          className="absolute bottom-12 flex h-16 w-16 items-center justify-center rounded-full border border-foreground/20 text-foreground/40 transition-all duration-500 hover:border-foreground/60 hover:text-foreground/80 opacity-0 animate-fade-in animation-delay-1200"
        >
          <ArrowDown className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
