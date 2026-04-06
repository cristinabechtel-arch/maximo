import { useLang } from "@/contexts/LangContext";
import { Quote } from "lucide-react";

const reviews = [
  {
    source: "Nocturno",
    quote: {
      it: "Un'opera fortemente ambivalente, costruita per contrasti — un noir dei sentimenti diretto verso l'ignoto. Non è un film che racconta da vicino i fatti del 1986 ma una riflessione più astratta su distruzione, memoria e coesistenza degli opposti.",
      en: "A strongly ambivalent work, built on contrasts — a noir of emotions directed toward the unknown. Not a film about the 1986 disaster, but a more abstract reflection on destruction, memory, and the coexistence of opposites.",
    },
    tone: { it: "Critica / Analitica", en: "Critical / Analytical" },
  },
  {
    source: "Taxi Drivers",
    quote: {
      it: "L'opera prima di Massimo Nardin è una bella esperienza da non perdere finché è in sala — ricca di buoni spunti di riflessione su trauma, memoria e l'eredità dei segreti familiari.",
      en: "Massimo Nardin's debut is a beautiful experience not to be missed while it's in theaters — rich in food for thought on trauma, memory, and the legacy of family secrets.",
    },
    tone: { it: "Positiva", en: "Positive" },
  },
  {
    source: "Il Maggio dei Libri",
    quote: {
      it: "Nardin firma il suo esordio con un kammerspiel che mette al centro due solitudini: un pasticciere riservato sui cinquant'anni e una giovane modella ucraina smarrita nella notte — muovendosi nella penombra con uno sguardo teso e silenzioso.",
      en: "Nardin signs his debut with a kammerspiel that puts two solitudes at the center: a reserved pastry chef in his fifties and a young Ukrainian model lost in the night — moving through the shadows with a tense and silent gaze.",
    },
    tone: { it: "Positiva", en: "Positive" },
  },
  {
    source: "Il Profumo della Dolce Vita",
    quote: {
      it: "Interpretazioni intense e ambizione tematica — il film è più forte nell'atmosfera e nella qualità autoriale.",
      en: "Intense performances and thematic ambition — the film is at its strongest in atmosphere and authorial quality.",
    },
    tone: { it: "Positiva", en: "Positive" },
  },
];

const PressSection = () => {
  const { t, lang } = useLang();

  return (
    <section id="press" className="bg-card py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-primary">{t("press.label")}</p>
        <h2 className="mt-3 font-heading text-4xl md:text-5xl font-light">{t("press.title")}</h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`border border-border bg-background/60 p-8 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <Quote className="h-5 w-5 text-primary/30 mb-4" />
              <p className="font-heading text-base leading-relaxed text-foreground/85 italic">
                "{review.quote[lang]}"
              </p>
              <div className="mt-6">
                <p className="font-heading text-sm font-semibold text-primary">{review.source}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressSection;
