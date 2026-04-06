import { useLang } from "@/contexts/LangContext";

const RecognitionSection = () => {
  const { t } = useLang();

  const items = [
    { year: "2026", titleKey: "rec.1.title", detailKey: "rec.1.detail", catKey: "rec.1.cat" },
    { year: "2026", titleKey: "rec.2.title", detailKey: "rec.2.detail", catKey: "rec.2.cat" },
    { year: "2026", titleKey: "rec.3.title", detailKey: "rec.3.detail", catKey: "rec.3.cat" },
    { year: "2023", titleKey: "rec.4.title", detailKey: "rec.4.detail", catKey: "rec.4.cat" },
    { year: "2023", titleKey: "rec.5.title", detailKey: "rec.5.detail", catKey: "rec.5.cat" },
    { year: "", titleKey: "rec.6.title", detailKey: "rec.6.detail", catKey: "rec.6.cat" },
    { year: "", titleKey: "rec.7.title", detailKey: "rec.7.detail", catKey: "rec.7.cat" },
  ];

  return (
    <section id="recognition" className="bg-background py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-primary">{t("recognition.label")}</p>
        <h2 className="mt-3 font-heading text-4xl md:text-5xl font-light">{t("recognition.title")}</h2>

        <div className="mt-16 space-y-0">
          {items.map((item, index) => (
            <div
              key={index}
              className="group grid grid-cols-1 md:grid-cols-[70px_1fr_auto] gap-4 items-start border-b border-border py-6 transition-colors hover:bg-card/50 px-4 -mx-4"
            >
              <span className="font-body text-xs text-primary font-medium">{item.year}</span>
              <div>
                <span className="inline-block font-body text-[10px] uppercase tracking-widest text-muted-foreground bg-muted px-2 py-0.5 mb-1.5">
                  {t(item.catKey)}
                </span>
                <p className="font-heading text-base font-semibold">{t(item.titleKey)}</p>
                <p className="mt-1 font-body text-xs text-muted-foreground max-w-2xl">{t(item.detailKey)}</p>
              </div>
              <div className="hidden md:block h-1.5 w-1.5 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100 mt-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecognitionSection;
