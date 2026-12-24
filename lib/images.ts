/** Path pubblici dopo sync: cartella `assets/` → `public/assets/` (URL `/assets/...`) */

export const heroFirstImageSrc = "/assets/hero-struttura-new.webp";

/** Home Chi siamo: due viste dello stesso intervento (struttura / ombre). */
export const homeChiSiamoImages = {
  struttura: {
    src: "/assets/home-chi-siamo-struttura-acciaio-chiuduno.webp",
    alt: "Intradosso delle travature reticolari in acciaio a Chiuduno (BG)",
    altEn: "Underside of steel lattice trusses in Chiuduno (BG)",
  },
  cantiere: {
    src: "/assets/industriale/centro-raccolta-rifiuti-chiuduno/vista-interna-travature-ombre-chiuduno.webp",
    alt: "Vista interna con travature reticolari in acciaio e ombre a Chiuduno (BG)",
    altEn: "Interior view of steel lattice trusses and shadows in Chiuduno (BG)",
  },
} as const;

export const projectPreview = [
  {
    href: "/progetti/residenziali",
    title: "Strutture per il residenziale",
    caption: "Ville e case in acciaio",
    image: "/assets/progetti-ambito-residenziale.webp",
    alt: "Render di una casa a due piani con ampie vetrate, parete in pietra e pergola in legno",
  },
  {
    href: "/progetti/industriali",
    title: "Progetti per l'industria",
    caption: "Capannoni, carichi da carroponte, disegni d'officina",
    image: "/assets/progetto2.webp",
    alt: "Capannone industriale in acciaio in fase di montaggio, con pilastri e travi di copertura",
  },
  {
    href: "/progetti/ricettivi",
    title: "Strutture per eventi",
    caption: "Mostre, seminari, convegni",
    image: "/assets/progetto-ricettivo.webp",
    alt: "Sala conferenze Superstudio con capriate in acciaio a vista",
  },
] as const;
