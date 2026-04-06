import { useLang } from "@/contexts/LangContext";

const PressAwardsSection = () => {
  const { t } = useLang();

  const items = [
    { year: "2007", titleKey: "rec.6.title", detailKey: "rec.6.detail", catKey: "rec.6.cat" },
    { year: "2022", titleKey: "rec.7.title", detailKey: "rec.7.detail", catKey: "rec.7.cat" },
    { year: "2023", titleKey: "rec.4.title", detailKey: "rec.4.detail", catKey: "rec.4.cat" },
    { year: "2023", titleKey: "rec.5.title", detailKey: "rec.5.detail", catKey: "rec.5.cat" },
    { year: "2026", titleKey: "rec.1.title", detailKey: "rec.1.detail", catKey: "rec.1.cat" },
    { year: "2026", titleKey: "rec.2.title", detailKey: "rec.2.detail", catKey: "rec.2.cat" },
    { year: "2026", titleKey: "rec.3.title", detailKey: "rec.3.detail", catKey: "rec.3.cat" },
  ];

  return (
    <section id="awards" className="bg-background pt-8 pb-32 px-8 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-body text-[11px] text-foreground/30 tracking-widest">03/</span>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("recognition.label")}</p>
        </div>
        <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-foreground">{t("recognition.title")}</h2>

        <div className="mt-16">
          {items.map((item, index) => (
            <div
              key={index}
              className="group grid grid-cols-1 md:grid-cols-[70px_1fr] gap-6 items-start border-b border-border py-8 transition-all duration-300 hover:pl-4"
            >
              <span className="font-body text-[11px] text-foreground/30 tracking-widest">{item.year}</span>
              <div>
                <span className="inline-block font-body text-[9px] uppercase tracking-[0.3em] text-foreground/25 mb-2">
                  {t(item.catKey)}
                </span>
                <p className="font-heading text-xl font-semibold text-foreground/80 group-hover:text-foreground transition-colors duration-300">
                  {t(item.titleKey)}
                </p>
                <p className="mt-2 font-body text-xs text-foreground/40 max-w-2xl leading-relaxed">
                  {t(item.detailKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressAwardsSection;
