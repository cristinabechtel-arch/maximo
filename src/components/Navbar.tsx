import { useLang } from "@/contexts/LangContext";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on navigation
  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 md:px-16 lg:px-20 transition-all duration-500 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md shadow-sm py-4"
            : "bg-transparent py-8"
        }`}
      >
        <a href="#" className="font-heading text-sm uppercase tracking-[0.2em] text-foreground/70">
          Massimo<br />Nardin
        </a>
        <div className="flex items-center gap-10">
          <div className="hidden md:flex items-center gap-10 font-body text-[11px] uppercase tracking-[0.25em] text-foreground/60">
            <a href="#work" className="transition-colors duration-300 hover:text-foreground">{t("nav.work")}</a>
            <a href="#awards" className="transition-colors duration-300 hover:text-foreground">{t("nav.awards")}</a>
            <a href="#about" className="transition-colors duration-300 hover:text-foreground">{t("nav.about")}</a>
            <a href="#contact" className="transition-colors duration-300 hover:text-foreground">{t("nav.contact")}</a>
          </div>
          <button
            onClick={() => setLang(lang === "it" ? "en" : "it")}
            className="font-body text-[11px] uppercase tracking-[0.25em] text-foreground/40 transition-colors duration-300 hover:text-foreground"
          >
            {lang === "it" ? "EN" : "IT"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-foreground/60 hover:text-foreground transition-colors duration-300"
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 transition-all duration-300 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <a href="#work" onClick={handleNavClick} className="font-body text-sm uppercase tracking-[0.25em] text-foreground/70 hover:text-foreground transition-colors duration-300">
          {t("nav.work")}
        </a>
        <a href="#awards" onClick={handleNavClick} className="font-body text-sm uppercase tracking-[0.25em] text-foreground/70 hover:text-foreground transition-colors duration-300">
          {t("nav.awards")}
        </a>
        <a href="#about" onClick={handleNavClick} className="font-body text-sm uppercase tracking-[0.25em] text-foreground/70 hover:text-foreground transition-colors duration-300">
          {t("nav.about")}
        </a>
        <a href="#contact" onClick={handleNavClick} className="font-body text-sm uppercase tracking-[0.25em] text-foreground/70 hover:text-foreground transition-colors duration-300">
          {t("nav.contact")}
        </a>
      </div>
    </>
  );
};

export default Navbar;
