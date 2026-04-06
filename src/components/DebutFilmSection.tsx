import { useLang } from "@/contexts/LangContext";
import { Quote } from "lucide-react";
import filmBambina from "@/assets/film-bambina.jpg";

const reviews = [
  {
    source: "Nocturno",
    quote: {
      it: "Un'opera fortemente ambivalente, costruita per contrasti — un noir dei sentimenti diretto verso l'ignoto. Un abile uso della regia nelle scene d'interno, oltre alla capacità di creare un affascinante intreccio di atmosfere e silenzi, ha dato vita ad un esordio promettente.",
      en: "A strongly ambivalent work, built on contrasts — a noir of emotions directed toward the unknown. A skillful use of direction in interior scenes, along with the ability to create a fascinating interplay of atmospheres and silences, has given rise to a promising debut.",
    },
  },
  {
    source: "Taxi Drivers",
    quote: {
      it: "L'opera prima di Massimo Nardin è una bella esperienza da non perdere — ricca di buoni spunti di riflessione su trauma, memoria e l'eredità dei segreti familiari.",
      en: "Massimo Nardin's debut is a beautiful experience not to be missed — rich in food for thought on trauma, memory, and the legacy of family secrets.",
    },
  },
  {
    source: "Il Maggio dei Libri",
    quote: {
      it: "Nardin firma il suo esordio con un kammerspiel che mette al centro due solitudini — muovendosi nella penombra con uno sguardo teso e silenzioso.",
      en: "Nardin signs his debut with a kammerspiel that puts two solitudes at the center — moving through the shadows with a tense and silent gaze.",
    },
  },
  {
    source: "Il Profumo della Dolce Vita",
    quote: {
      it: "Interpretazioni intense e ambizione tematica — il film è più forte nell'atmosfera e nella qualità autoriale.",
      en: "Intense performances and thematic ambition — the film is at its strongest in atmosphere and authorial quality.",
    },
  },
];

const DebutFilmSection = () => {
  const { t, lang } = useLang();

  return (
    <section id="work" className="bg-background pt-8 pb-32 px-8 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Section counter + title */}
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-body text-[11px] text-foreground/30 tracking-widest">01/</span>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("film.label")}</p>
        </div>
        <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-foreground">
          La bambina<br />di Chernobyl
        </h2>

        {/* Trailer embed */}
        <div id="trailer" className="mt-16">
          <div className="relative w-full aspect-video bg-card overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/h4bec6F44vQ?rel=0&modestbranding=1&color=white"
              title="La bambina di Chernobyl — Trailer ufficiale"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        {/* Film details grid */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-body text-sm leading-[1.8] text-foreground/60">{t("film.synopsis")}</p>
            <p className="mt-6 font-body text-sm leading-[1.8] text-foreground/40 italic">{t("film.critics")}</p>
          </div>

          <div className="grid grid-cols-2 gap-y-8 gap-x-8">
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
                <p className="font-body text-[10px] uppercase tracking-[0.3em] text-foreground/30 mb-2">{t(labelKey as string)}</p>
                <p className="font-body text-sm text-foreground/80">
                  {value || (labelKey === "film.duration" ? t("film.minutes") : t("film.genreValue"))}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* Critical reception */}
        <div className="mt-32 border-t border-border pt-20">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-body text-[11px] text-foreground/30 tracking-widest">01.1/</span>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("press.label")}</p>
          </div>
          <h3 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-foreground">{t("press.title")}</h3>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {reviews.map((review, index) => (
              <div
                key={index}
                className={`bg-background p-10 ${index === 0 ? "md:col-span-3" : ""}`}
              >
                <Quote className="h-4 w-4 text-foreground/15 mb-6" />
                <p className="font-heading text-lg leading-relaxed text-foreground/70 italic">
                  "{review.quote[lang]}"
                </p>
                <p className="mt-8 font-body text-[11px] uppercase tracking-[0.3em] text-foreground/40">{review.source}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DebutFilmSection;
