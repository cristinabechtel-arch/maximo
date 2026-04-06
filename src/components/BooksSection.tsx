import { useLang } from "@/contexts/LangContext";

const BooksSection = () => {
  const { t } = useLang();

  const books = [
    {
      title: t("books.book1.title"),
      subtitle: t("books.book1.subtitle"),
      publisher: t("books.book1.publisher"),
      desc: t("books.book1.desc"),
    },
    {
      title: t("books.book2.title"),
      subtitle: t("books.book2.subtitle"),
      publisher: t("books.book2.publisher"),
      desc: t("books.book2.desc"),
    },
    {
      title: t("books.book3.title"),
      subtitle: t("books.book3.subtitle"),
      publisher: t("books.book3.publisher"),
      desc: t("books.book3.desc"),
    },
  ];

  return (
    <section id="books" className="bg-background py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-primary">{t("books.label")}</p>
        <h2 className="mt-3 font-heading text-4xl md:text-5xl font-light">{t("books.title")}</h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {books.map((book) => (
            <div key={book.title} className="border border-border bg-card p-6 flex flex-col">
              <h3 className="font-heading text-xl font-semibold leading-tight">{book.title}</h3>
              <p className="mt-1 font-heading text-sm italic text-muted-foreground">{book.subtitle}</p>
              <p className="mt-3 font-body text-xs uppercase tracking-widest text-primary">{book.publisher}</p>
              <p className="mt-4 font-body text-xs leading-relaxed text-muted-foreground flex-1">{book.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BooksSection;
