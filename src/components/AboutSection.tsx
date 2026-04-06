import { useLang } from "@/contexts/LangContext";

const AboutSection = () => {
  const { t } = useLang();

  const roles = [
    { title: t("about.role1"), desc: t("about.role1desc") },
    { title: t("about.role2"), desc: t("about.role2desc") },
    { title: t("about.role3"), desc: t("about.role3desc") },
    { title: t("about.role4"), desc: t("about.role4desc") },
  ];

  const books = [
    { title: t("books.book1.title"), subtitle: t("books.book1.subtitle"), publisher: t("books.book1.publisher"), desc: t("books.book1.desc") },
    { title: t("books.book2.title"), subtitle: t("books.book2.subtitle"), publisher: t("books.book2.publisher"), desc: t("books.book2.desc") },
    { title: t("books.book3.title"), subtitle: t("books.book3.subtitle"), publisher: t("books.book3.publisher"), desc: t("books.book3.desc") },
  ];

  return (
    <section id="about" className="bg-card pt-8 pb-32 px-8 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-body text-[11px] text-foreground/30 tracking-widest">04/</span>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("about.label")}</p>
        </div>
        <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          {t("about.title1")}<br />
          <span className="text-foreground/60">{t("about.title2")}</span>
        </h2>
        <p className="mt-4 font-body text-sm uppercase tracking-[0.2em] text-foreground/35">{t("about.subtitle")}</p>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Bio */}
          <div className="space-y-6 font-body text-sm leading-[1.9] text-foreground/50">
            <p>{t("about.bio1")}</p>
            <p>{t("about.bio2")}</p>
            <p>{t("about.bio3")}</p>
            <p>{t("about.bio4")}</p>

            <div className="pt-8 border-t border-border">
              <p className="font-heading text-xl italic text-foreground/60">{t("about.quote")}</p>
              <p className="mt-2 font-body text-[11px] uppercase tracking-[0.3em] text-foreground/30">{t("about.quoteSource")}</p>
            </div>
          </div>

          {/* Roles */}
          <div className="space-y-0">
            {roles.map(({ title, desc }, index) => (
              <div key={title} className="py-6 border-b border-border group">
                <div className="flex items-baseline gap-4">
                  <span className="font-body text-[10px] text-foreground/20 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-heading text-lg font-semibold text-foreground/80 group-hover:text-foreground transition-colors duration-300">{title}</p>
                    <p className="mt-1 font-body text-xs text-foreground/35">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="mt-32 border-t border-border pt-20">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-body text-[11px] text-foreground/30 tracking-widest">04.1/</span>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("books.label")}</p>
          </div>
          <h3 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-foreground">{t("books.title")}</h3>
          <p className="mt-4 font-body text-sm uppercase tracking-[0.2em] text-foreground/35">{t("books.subtitle")}</p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {books.map((book) => (
              <div key={book.title} className="bg-card p-8">
                <p className="font-body text-[10px] uppercase tracking-[0.3em] text-foreground/25 mb-4">{book.publisher}</p>
                <h4 className="font-heading text-xl font-semibold text-foreground/80 leading-tight">{book.title}</h4>
                <p className="mt-2 font-heading text-sm italic text-foreground/40">{book.subtitle}</p>
                <p className="mt-3 font-body text-xs leading-relaxed text-foreground/45">{book.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
