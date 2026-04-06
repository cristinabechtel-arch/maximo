import { useLang } from "@/contexts/LangContext";
import { ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const { t } = useLang();

  return (
    <section id="contact" className="bg-background pt-8 pb-32 px-8 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-body text-[11px] text-foreground/30 tracking-widest">05/</span>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("contact.label")}</p>
        </div>

        <div className="mt-8">
          <h2 className="font-heading text-5xl md:text-8xl font-bold tracking-tight text-foreground leading-[0.9]">
            {t("contact.title1")}<br />
            <span className="text-foreground/50">{t("contact.title2")}</span>
          </h2>
          <p className="mt-10 max-w-xl font-body text-sm text-foreground/40 leading-[1.9]">
            {t("contact.desc")}
          </p>

          <a
            href="mailto:contact@massimonardin.com"
            className="group mt-12 inline-flex items-center gap-4 border border-foreground/20 px-10 py-5 font-body text-[11px] uppercase tracking-[0.3em] text-foreground/70 transition-all duration-500 hover:border-foreground hover:text-foreground hover:pl-14"
          >
            {t("contact.cta")}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* External links */}
        <div className="mt-20 flex flex-wrap gap-8">
          {[
            { label: "FilmItalia", url: "https://filmitalia.org/en/film/201310/" },
            { label: "Trailer", url: "https://www.youtube.com/watch?v=h4bec6F44vQ" },
          ].map(({ label, url }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[11px] uppercase tracking-[0.25em] text-foreground/25 transition-colors duration-300 hover:text-foreground/70"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>

      <footer className="max-w-6xl mx-auto mt-32 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-heading text-lg text-foreground/60">Massimo Nardin</span>
        <p className="font-body text-[10px] text-foreground/20 uppercase tracking-[0.3em]">
          © {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
};

export default ContactSection;
