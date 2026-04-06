import { useLang } from "@/contexts/LangContext";
import { Play } from "lucide-react";
import { useState } from "react";

type ShortFilm = {
  id: string;
  titleKey: string;
  year: string;
  descKey: string;
  videoUrl: string | null; // YouTube embed URL, null if not yet available
  roleKey: string;
};

const shortFilms: ShortFilm[] = [
  {
    id: "cimbro",
    titleKey: "shorts.film1.title",
    year: "",
    descKey: "shorts.film1.desc",
    videoUrl: null,
    roleKey: "shorts.film1.role",
  },
];

const ShortFilmsSection = () => {
  const { t } = useLang();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="shorts" className="bg-card pt-8 pb-32 px-8 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-body text-[11px] text-foreground/30 tracking-widest">02/</span>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-foreground/50">{t("shorts.label")}</p>
        </div>
        <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-foreground">{t("shorts.title")}</h2>
        <p className="mt-6 font-body text-sm text-foreground/50 leading-[1.8] max-w-2xl">
          {t("shorts.intro")}
        </p>

        {/* Films grid */}
        <div className="mt-16 grid grid-cols-1 gap-px bg-border">
          {shortFilms.map((film) => (
            <div key={film.id} className="bg-card p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Video / Placeholder */}
                <div className="relative w-full aspect-video bg-background overflow-hidden">
                  {film.videoUrl && activeVideo === film.id ? (
                    <iframe
                      src={film.videoUrl}
                      title={t(film.titleKey)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <button
                      onClick={() => film.videoUrl && setActiveVideo(film.id)}
                      className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 group transition-all"
                      disabled={!film.videoUrl}
                    >
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
                        film.videoUrl 
                          ? "border-foreground/20 group-hover:border-foreground/60 group-hover:bg-foreground/5" 
                          : "border-foreground/10"
                      }`}>
                        <Play className={`w-5 h-5 ${film.videoUrl ? "text-foreground/50 group-hover:text-foreground" : "text-foreground/20"}`} />
                      </div>
                      {!film.videoUrl && (
                        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-foreground/25">
                          {t("shorts.comingSoon")}
                        </span>
                      )}
                    </button>
                  )}
                </div>

                {/* Info */}
                <div>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                    {t(film.titleKey)}
                  </h3>
                  {film.year && (
                    <span className="mt-2 inline-block font-body text-[11px] text-foreground/30 tracking-widest">{film.year}</span>
                  )}
                  <p className="mt-2 font-body text-[10px] uppercase tracking-[0.3em] text-foreground/40">
                    {t(film.roleKey)}
                  </p>
                  <p className="mt-4 font-body text-sm leading-[1.8] text-foreground/50">
                    {t(film.descKey)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShortFilmsSection;
