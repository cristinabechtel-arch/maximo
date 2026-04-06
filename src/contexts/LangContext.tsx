import React, { createContext, useContext, useState, useCallback } from "react";

type Lang = "it" | "en";

type Translations = {
  [key: string]: { it: string; en: string };
};

const translations: Translations = {
  // Nav — minimal producer-focused
  "nav.work": { it: "Lavori", en: "Work" },
  "nav.about": { it: "Chi sono", en: "About" },
  "nav.awards": { it: "Riconoscimenti", en: "Awards" },
  "nav.contact": { it: "Contatti", en: "Contact" },

  // Hero
  "hero.subtitle": { it: "Regista · Sceneggiatore", en: "Film Director · Screenwriter" },
  "hero.desc": {
    it: "Regista di La bambina di Chernobyl — un noir dei sentimenti che esplora trauma, memoria e la coesistenza degli opposti. Nelle sale italiane.",
    en: "Director of La bambina di Chernobyl — a noir of emotions exploring trauma, memory, and the coexistence of opposites. Now in Italian theaters.",
  },
  "hero.explore": { it: "Filmografia", en: "Filmography" },
  "hero.showreel": { it: "Guarda il trailer", en: "Watch Trailer" },
  "hero.contact": { it: "Contatti", en: "Get in Touch" },

  // Showreel
  "showreel.label": { it: "Showreel", en: "Showreel" },
  "showreel.trailerLabel": { it: "Trailer ufficiale", en: "Official Trailer" },

  // Film
  "film.label": { it: "Opera prima", en: "Debut Feature Film" },
  "film.synopsis": {
    it: "Notte di Halloween ad Ancona. Christian, pasticciere cinquantenne solitario e diabetico, sta preparando una torta di matrimonio quando Nina — una giovane ucraina in difficoltà — si presenta alla sua porta. Negli anni '80, Christian aveva ospitato la mamma della ragazza in un programma per i bambini di Chernobyl. Un noir dei sentimenti si dipana mentre passato e presente si intrecciano, tessendo temi di trauma, memoria e segreti familiari.",
    en: "Halloween night in Ancona. Christian, a solitary fifty-year-old pastry chef, is working on a wedding cake when Nina — a young Ukrainian woman in distress — arrives at his door. In the 1980s, Christian had hosted her mother through a program for the children of Chernobyl. A noir of emotions unfolds as past and present collide, weaving together themes of trauma, memory, and family secrets.",
  },
  "film.critics": {
    it: "Descritto dalla critica come un \"kammerspiel\" costruito sui contrasti — distruzione e rinascita, solitudine e connessione — il film esplora i legami invisibili che uniscono estranei attraverso decenni e confini.",
    en: "Described by critics as a \"kammerspiel\" built on contrasts — destruction and rebirth, solitude and connection — the film explores the invisible ties that bind strangers across decades and borders.",
  },
  "film.director": { it: "Regia e sceneggiatura", en: "Director & Screenwriter" },
  "film.cowriter": { it: "Co-sceneggiatore", en: "Co-Screenwriter" },
  "film.cast": { it: "Cast", en: "Cast" },
  "film.production": { it: "Produzione", en: "Production" },
  "film.cinematography": { it: "Fotografia", en: "Cinematography" },
  "film.distribution": { it: "Distribuzione", en: "Distribution" },
  "film.duration": { it: "Durata", en: "Duration" },
  "film.genre": { it: "Genere", en: "Genre" },
  "film.genreValue": { it: "Drammatico / Noir", en: "Drama / Noir" },
  "film.minutes": { it: "89 minuti", en: "89 minutes" },
  "film.officialTrailer": { it: "▶ Trailer ufficiale", en: "▶ Official Trailer" },
  "film.inTheaters": { it: "Nelle sale", en: "In Theaters" },

  // About
  "about.label": { it: "Biografia", en: "About" },
  "about.title1": { it: "Regista,", en: "Director," },
  "about.title2": { it: "Sceneggiatore", en: "Screenwriter" },
  "about.subtitle": { it: "Visione autoriale, risultati concreti", en: "Authorial vision, proven results" },
  "about.bio1": {
    it: "Un regista che costruisce immagini che restano. Il cinema di Massimo Nardin nasce dalla tensione tra rigore autoriale e forza narrativa — un equilibrio raro che trasforma temi universali come memoria, trauma e identità in esperienze cinematografiche intime e visivamente essenziali.",
    en: "A filmmaker who builds images that linger. Massimo Nardin's cinema is born from the tension between authorial rigor and narrative power — a rare balance that transforms universal themes like memory, trauma, and identity into intimate, visually essential cinematic experiences.",
  },
  "about.bio2": {
    it: "La sua opera prima, La bambina di Černobyl, ha ottenuto il contributo selettivo del Ministero della Cultura (€500.000), si è classificata prima nel bando della Marche Film Commission ed è stata distribuita nelle sale italiane — dimostrando la capacità di portare un progetto autoriale dalla visione allo schermo, con risultati concreti e riconoscimenti istituzionali.",
    en: "His debut feature, La bambina di Černobyl, received €500,000 in selective funding from the Ministry of Culture, ranked first in the Marche Film Commission call, and was released theatrically across Italy — proving the ability to take an authorial project from vision to screen, with concrete results and institutional recognition.",
  },
  "about.bio3": {
    it: "Lavori come Cimbro rivelano una ricerca più radicale sul linguaggio cinematografico, dove il paesaggio diventa esperienza e il tempo si dilata in percezione. In questa tensione tra racconto e visione — influenzata dalla tradizione europea più alta, da Tarkovskij in poi — si definisce una cifra stilistica personale, capace di rendere accessibili anche contenuti profondi e stratificati.",
    en: "Works like Cimbro reveal a more radical exploration of cinematic language, where landscape becomes experience and time expands into perception. In this tension between narrative and vision — influenced by the highest European tradition, from Tarkovsky onward — a personal style emerges, one that makes even layered, profound content accessible.",
  },
  "about.bio4": {
    it: "Sceneggiatore premiato (Premio Internazionale Salvatore Quasimodo), autore di tre libri sul cinema e docente universitario — oggi è impegnato nello sviluppo di nuovi progetti che coniugano profondità artistica e apertura internazionale. Aperto a collaborazioni con produttori e partner che cercano cinema d'autore contemporaneo con un reale potenziale di posizionamento festivaliero e di mercato.",
    en: "Award-winning screenwriter (Premio Internazionale Salvatore Quasimodo), author of three books on cinema, and university lecturer — he is currently developing new projects that combine artistic depth with international reach. Open to collaborations with producers and partners seeking contemporary auteur cinema with real festival and market positioning potential.",
  },
  "about.role1": { it: "Regista", en: "Director" },
  "about.role1desc": { it: "Opera prima in distribuzione nazionale — contributo MiC €500.000", en: "Debut feature in national theatrical release — MiC funding €500,000" },
  "about.role2": { it: "Sceneggiatore premiato", en: "Award-Winning Screenwriter" },
  "about.role2desc": { it: "Premio Internazionale Salvatore Quasimodo + contributo MiBAC", en: "Premio Internazionale Salvatore Quasimodo + MiBAC funding" },
  "about.role3": { it: "Visione autoriale", en: "Authorial Vision" },
  "about.role3desc": { it: "Cinema d'autore con potenziale festivaliero e di mercato internazionale", en: "Auteur cinema with real festival and international market potential" },
  "about.role4": { it: "Autore e critico", en: "Author & Critic" },
  "about.role4desc": { it: "3 libri pubblicati — docente LUMSA e Roma Tre", en: "3 published books — lecturer at LUMSA and Roma Tre" },

  // Books
  "books.label": { it: "Pubblicazioni", en: "Publications" },
  "books.title": { it: "Lo sguardo", en: "The Gaze" },
  "books.subtitle": { it: "Saggi, libri e ricerca sul cinema", en: "Essays, Books & Film Research" },
  "books.book1.title": { it: "Evocare l'inatteso", en: "Evocare l'inatteso" },
  "books.book1.subtitle": { it: "Lo sguardo trasfigurante nel cinema di Andrej Tarkovskij", en: "The Transfiguring Gaze in the Cinema of Andrei Tarkovsky" },
  "books.book1.publisher": { it: "ANCCI", en: "ANCCI" },
  "books.book1.desc": {
    it: "Un'indagine sul cinema come esperienza di trasformazione e rivelazione.",
    en: "An inquiry into cinema as an experience of transformation and revelation.",
  },
  "books.book2.title": { it: "Il cinema e le Muse", en: "Il cinema e le Muse" },
  "books.book2.subtitle": { it: "Cinema e le arti", en: "Cinema and the Arts" },
  "books.book2.publisher": { it: "Aracne", en: "Aracne" },
  "books.book2.desc": {
    it: "Un dialogo tra cinema e arti, dove l'immagine diventa punto d'incontro tra linguaggi e percezioni.",
    en: "A dialogue between cinema and the arts, where the image becomes a meeting point between languages and perceptions.",
  },
  "books.book3.title": { it: "Il giuda digitale", en: "Il giuda digitale" },
  "books.book3.subtitle": { it: "Il cinema del futuro dalle ceneri del passato", en: "The Cinema of the Future from the Ashes of the Past" },
  "books.book3.publisher": { it: "Carocci", en: "Carocci" },
  "books.book3.desc": {
    it: "Una riflessione critica sul presente del cinema e sulle sue possibili evoluzioni.",
    en: "A critical reflection on the present of cinema and its possible evolutions.",
  },

  // Short Films
  "shorts.label": { it: "Cortometraggi", en: "Short Films" },
  "shorts.title": { it: "Cortometraggi", en: "Short Films" },
  "shorts.intro": {
    it: "Cortometraggi scritti e diretti — finalisti in festival cinematografici internazionali.",
    en: "Short films written and directed — selected as finalists at international film festivals.",
  },
  "shorts.comingSoon": { it: "Video in arrivo", en: "Coming soon" },
  "shorts.film1.title": { it: "Cimbro", en: "Cimbro" },
  "shorts.film1.desc": { it: "Dettagli in aggiornamento.", en: "Details coming soon." },
  "shorts.film1.role": { it: "Regia e sceneggiatura", en: "Writer & Director" },

  // Press
  "press.label": { it: "Stampa e critiche", en: "Press & Reviews" },
  "press.title": { it: "Ricezione critica", en: "Critical Reception" },

  // Recognition
  "recognition.label": { it: "Riconoscimenti", en: "Recognition" },
  "recognition.title": { it: "Premi e traguardi", en: "Awards & Milestones" },
  "rec.1.title": { it: "David di Donatello — Catalogo ufficiale", en: "David di Donatello — Official Catalog" },
  "rec.1.detail": { it: "Presente nel catalogo ufficiale \"Film italiani nelle sale\" dell'Accademia del Cinema Italiano", en: "Listed in the official \"Italian Films in Theaters\" catalog of the Accademia del Cinema Italiano" },
  "rec.1.cat": { it: "Eleggibilità", en: "Eligibility" },
  "rec.2.title": { it: "Anteprima nazionale — Ancona", en: "National Premiere — Ancona" },
  "rec.2.detail": { it: "Anteprima il 20 marzo 2026 al Multiplex Giometti con proiezione sold-out e Q&A con cast e regista", en: "Premiere on March 20, 2026 at Multiplex Giometti with sold-out screening and Q&A with cast and director" },
  "rec.2.cat": { it: "Anteprima", en: "Premiere" },
  "rec.3.title": { it: "Uscita nelle sale italiane", en: "Theatrical Release — Italian Cinemas" },
  "rec.3.detail": { it: "Distribuzione nazionale dal 26 marzo 2026 — distribuzione White Lion Media", en: "Nationwide release from March 26, 2026 — distributed by White Lion Media" },
  "rec.3.cat": { it: "Uscita", en: "Release" },
  "rec.4.title": { it: "Contributo selettivo MiC — €500.000", en: "MiC Selective Contribution — €500,000" },
  "rec.4.detail": { it: "Contributo selettivo del Ministero della Cultura per prime e seconde opere — riconoscimento ufficiale del progetto", en: "Ministry of Culture (MiC) selective funding for first and second feature films — official recognition of the project" },
  "rec.4.cat": { it: "Finanziamento", en: "Funding" },
  "rec.5.title": { it: "Marche Film Commission — Primo classificato", en: "Marche Film Commission — First Place" },
  "rec.5.detail": { it: "Primo nella graduatoria del bando regionale per la produzione audiovisiva della Marche Film Commission", en: "Ranked first in the Marche Film Commission regional audiovisual production funding" },
  "rec.5.cat": { it: "Finanziamento", en: "Funding" },
  "rec.6.title": { it: "Premio Int. di Sceneggiatura Salvatore Quasimodo", en: "Premio Int. di Sceneggiatura Salvatore Quasimodo" },
  "rec.6.detail": { it: "Vinto per la sceneggiatura originale \"Transilvaniaburg\" — ottenuto anche il contributo MiBAC per lo sviluppo", en: "Won for the original screenplay \"Transilvaniaburg\" — also received MiBAC development funding" },
  "rec.6.cat": { it: "Premio sceneggiatura", en: "Screenwriting Award" },
  "rec.7.title": { it: "Premio della Critica — Bulli ed Eroi, Festival di Venezia", en: "Critics' Award — Bulli ed Eroi, Venice Film Festival" },
  "rec.7.detail": { it: "Premio della Critica al Festival Internazionale del Film per Ragazzi \"Bulli ed Eroi\", nell'ambito del Festival di Venezia", en: "Critics' Award at the International Children's Film Festival \"Bulli ed Eroi\", within the Venice Film Festival" },
  "rec.7.cat": { it: "Premio", en: "Award" },


  // Contact
  "contact.label": { it: "Collaborazioni", en: "Collaboration" },
  "contact.title1": { it: "Portiamo le storie", en: "Let's Bring Stories" },
  "contact.title2": { it: "alla vita", en: "to Life" },
  "contact.desc": {
    it: "Dalle sceneggiature premiate all'opera prima Bambina di Černobyl, apprezzata per la sua atmosfera e visione — sono interessato a collaborazioni con produttori, festival e distributori che credono nel potere del racconto cinematografico.",
    en: "From award-winning screenplays to the debut feature Bambina di Černobyl, praised for its atmosphere and vision — I'm interested in collaborations with producers, festivals, and distributors who believe in the power of cinematic storytelling.",
  },
  "contact.cta": { it: "Scrivimi", en: "Get in Touch" },
};

type LangContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const LangContext = createContext<LangContextType>({
  lang: "it",
  setLang: () => {},
  t: (key: string) => key,
});

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("it");

  const t = useCallback(
    (key: string) => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[lang];
    },
    [lang]
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
