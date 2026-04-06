import { useLang } from "@/contexts/LangContext";
import filmBambina from "@/assets/film-bambina.jpg";

const FilmographySection = () => {
  const { t } = useLang();

  return (
    <section id="filmography" className="bg-background py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-primary">{t("film.label")}</p>
          <h2 className="mt-3 font-heading text-4xl md:text-5xl font-light">La bambina di Chernobyl</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="relative overflow-hidden">
            <img
              src={filmBambina}
              alt="Scena da La bambina di Chernobyl"
              loading="lazy"
              width={1600}
              height={900}
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/80 to-transparent p-6">
              <div className="flex items-center gap-3">
                <span className="bg-primary/20 text-primary px-3 py-1 font-body text-[10px] uppercase tracking-widest">{t("film.inTheaters")}</span>
                <span className="font-body text-xs text-muted-foreground">26 marzo 2026</span>
              </div>
            </div>
          </div>

          <div>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">{t("film.synopsis")}</p>
            <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground italic">{t("film.critics")}</p>

            <div className="mt-8 grid grid-cols-2 gap-y-5 gap-x-6">
              {[
                ["film.director", "Massimo Nardin"],
                ["film.cowriter", "Luca Caprara"],
                ["film.cast", "Vincenzo Pirrotta, Yeva Sai"],
                ["film.production", "Cine 1 Italia"],
                ["film.cinematography", "Eugenio Cinti Luciani"],
                ["film.distribution", "White Lion Media"],
                ["film.duration", null],
                ["film.genre", null],
              ].map(([labelKey, value]) => (
                <div key={labelKey as string}>
                  <p className="font-body text-[10px] uppercase tracking-widest text-primary mb-1">{t(labelKey as string)}</p>
                  <p className="font-body text-sm text-foreground">
                    {value || (labelKey === "film.duration" ? t("film.minutes") : t("film.genreValue"))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="https://www.youtube.com/watch?v=h4bec6F44vQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:brightness-110"
              >
                {t("film.officialTrailer")}
              </a>
              <a
                href="https://filmitalia.org/en/film/201310/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 font-body text-xs uppercase tracking-wider text-muted-foreground transition-all hover:border-primary hover:text-primary"
              >
                FilmItalia
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilmographySection;
