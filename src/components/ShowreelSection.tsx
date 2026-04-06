import { useLang } from "@/contexts/LangContext";

const ShowreelSection = () => {
  const { t } = useLang();

  return (
    <section id="showreel" className="bg-foreground py-16 px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-6">
          {t("showreel.label")}
        </p>
        <div className="relative w-full aspect-video bg-foreground">
          <iframe
            src="https://www.youtube.com/embed/h4bec6F44vQ?rel=0&modestbranding=1&color=white"
            title="La bambina di Chernobyl — Trailer ufficiale"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
            loading="lazy"
          />
        </div>
        <p className="mt-4 font-heading text-sm text-primary/60 italic">
          La bambina di Chernobyl — {t("showreel.trailerLabel")}
        </p>
      </div>
    </section>
  );
};

export default ShowreelSection;
