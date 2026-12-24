import type { ReactNode } from "react";
import type { ProjectArea, ProjectCasePreview } from "./types";

export const projectCategories: Record<
  ProjectArea,
  {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    intro: ReactNode;
    cases: ProjectCasePreview[];
  }
> = {
  residenziali: {
    metaTitle: "Progetti in ambito residenziale",
    metaDescription:
      "Ville, case e complessi in acciaio e misto, progettazione strutturale Studio Capoferri.",
    heading: "Strutture residenziali",
    intro: (
      <>
        <p className="copy-rhythm mb-4 text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          Ville, case, complessi, edifici a più piani. Acciaio, cemento armato, misto.
        </p>
        <p className="copy-rhythm text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          Il telaio, le luci, le fondazioni e il montaggio si definiscono insieme all&apos;architettura, sul lotto.
        </p>
      </>
    ),
    cases: [
      {
        slug: "villa-acciaio-pollenza",
        title: "Villa in acciaio - Pollenza (MC)",
        caption: "Villa in acciaio - Pollenza (MC)",
        cover: "/assets/residenza-privata-acciaio.webp",
        alt: "Telaio e travi di copertura in acciaio della villa a Pollenza (MC)",
        href: "/progetti/residenziali/villa-acciaio-pollenza",
      },
      {
        slug: "villa-acciaio-salsomaggiore",
        title: "Villa in acciaio - Salsomaggiore Terme (PR)",
        caption: "Villa in acciaio - Salsomaggiore Terme (PR)",
        cover: "/assets/residenziale/villa-acciaio-salsomaggiore/carpenteria-metallica-villa-acciaio.webp",
        alt: "Montaggio del telaio in carpenteria metallica, villa in acciaio a Salsomaggiore Terme (PR)",
        href: "/progetti/residenziali/villa-acciaio-salsomaggiore",
      },
      {
        slug: "casa-acciaio-brianza",
        title: "Casa in acciaio - Brianza",
        caption: "Casa in acciaio - Brianza",
        cover: "/assets/residenziale/casa-acciaio-brianza/elevazione-telaio-acciaio-casa-brianza.webp",
        alt: "Elevazione del telaio in acciaio, con copertura in lamiera grecata, casa in Brianza",
        href: "/progetti/residenziali/casa-acciaio-brianza",
      },
    ],
  },
  industriali: {
    metaTitle: "Progetti in ambito industriale",
    metaDescription:
      "Capannoni, silos, tralicci per telecomunicazioni e opere industriali per imprese generali e general contractor: carroponte, grandi luci, disegni d'officina. Studio Capoferri.",
    heading: "Progetti industriali",
    intro: (
      <>
        <p className="copy-rhythm mb-4 text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          Capannoni, logistica, produzione, silos agricoli e industriali, tralicci e pali per telecomunicazioni,
          sopraelevazioni. Carichi da carroponte, grandi luci, tempi di montaggio: committenze tipiche di imprese
          generali e general contractor.
        </p>
        <p className="copy-rhythm text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          L&apos;acciaio è spesso il materiale giusto: resistenza, officina, adattamento all&apos;impianto esistente. Per
          il percorso tecnico dedicato vedi{" "}
          <a
            href="/progettazione-strutturale-per-general-contractor"
            title="Progettazione strutturale per general contractor - Studio Capoferri"
            className="link-accent"
          >
            progettazione strutturale per general contractor
          </a>
          .
        </p>
      </>
    ),
    cases: [
      {
        slug: "tralicci-pali-telecomunicazioni",
        title: "Tralicci e pali per telecomunicazioni",
        caption: "Tralicci e pali per telecomunicazioni",
        cover:
          "/assets/industriale/tralicci-pali-telecomunicazioni/montaggio-traliccio-reticolare-telecomunicazioni.webp",
        alt: "Montaggio di traliccio reticolare in acciaio per telecomunicazioni",
        href: "/progetti/industriali/tralicci-pali-telecomunicazioni",
      },
      {
        slug: "silos-metallici",
        title: "Silos metallici",
        caption: "Silos metallici",
        cover: "/assets/industriale/silos-metallici/silos-rossi-interni-stabilimento.webp",
        alt: "Silos metallici rossi in stabilimento, G.P. DI PIAZZON S.R.L.",
        href: "/progetti/industriali/silos-metallici",
      },
      {
        slug: "centro-raccolta-rifiuti-chiuduno",
        title: "Centro raccolta rifiuti - Chiuduno (BG)",
        caption: "Centro raccolta rifiuti - Chiuduno (BG)",
        cover:
          "/assets/industriale/centro-raccolta-rifiuti-chiuduno/copertura-reticolare-cielo-blu-chiuduno.webp",
        alt: "Struttura reticolare in acciaio del centro raccolta rifiuti a Chiuduno (BG)",
        href: "/progetti/industriali/centro-raccolta-rifiuti-chiuduno",
      },
      {
        slug: "copertura-edificio-verniciatura-maranello",
        title: "Tettoia reticolare - Maranello (MO)",
        caption: "Tettoia reticolare - Maranello (MO)",
        cover:
          "/assets/industriale/copertura-edificio-verniciatura-maranello/struttura-reticolare-grande-luce-edificio-verniciatura-maranello.webp",
        alt: "Tettoia reticolare in acciaio a grande luce a Maranello (MO)",
        href: "/progetti/industriali/copertura-edificio-verniciatura-maranello",
      },
      {
        slug: "capannone-erbusco",
        title: "Capannone industriale - Erbusco (BS)",
        caption: "Capannone industriale - Erbusco (BS)",
        cover: "/assets/industriale/capannone-erbusco/progettazione-strutture-adro.webp",
        alt: "Telaio in acciaio del capannone in costruzione, con tamponamenti e copertura, Erbusco (BS)",
        href: "/progetti/industriali/capannone-erbusco",
      },
      {
        slug: "ampliamento-complesso-zootecnico",
        title: "Complesso zootecnico - Castegnato (BS)",
        caption: "Complesso zootecnico - Castegnato (BS)",
        cover: "/assets/industriale/ampliamento-complesso-zootecnico/vista-aerea-ampliamento-complesso-zootecnico.webp",
        alt: "Vista aerea delle capriate metalliche per l'ampliamento di un complesso zootecnico a Castegnato (BS)",
        href: "/progetti/industriali/ampliamento-complesso-zootecnico",
      },
      {
        slug: "centro-direzionale-provaglio-diseo",
        title: "Centro direzionale - Provaglio d'Iseo (BS)",
        caption: "Centro direzionale - Provaglio d'Iseo (BS)",
        cover: "/assets/industriale/centro-direzionale-provaglio-diseo/vista-generale-soppalco-centro-direzionale-provaglio-diseo.webp",
        alt: "Telaio del soppalco in acciaio sotto la copertura prefabbricata, Provaglio d'Iseo (BS)",
        href: "/progetti/industriali/centro-direzionale-provaglio-diseo",
      },
      {
        slug: "lamiere-da-getto-spinelli",
        title: "Lamiere da getto in acciaio - Adro (BS)",
        caption: "Lamiere da getto in acciaio - Adro (BS)",
        cover:
          "/assets/industriale/lamiere-da-getto-spinelli/prova-carico-lamiera-getto-spinelli.webp",
        alt: "Prova di carico su lamiera da getto in acciaio con solaio collaborante, Adro (BS)",
        href: "/progetti/industriali/lamiere-da-getto-spinelli",
      },
    ],
  },
  ricettivi: {
    metaTitle: "Progetti ricettivi e spazi pubblici",
    metaDescription:
      "Mostre, seminari, spazi per eventi. Superstudio e altri interventi Studio Capoferri.",
    heading: "Strutture per eventi",
    intro: (
      <>
        <p className="copy-rhythm mb-4 text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          Mostre, seminari, convegni, spazi per eventi.
        </p>
        <p className="copy-rhythm text-[0.98rem] text-[#444] sm:text-[1.05rem]">
          Sale e padiglioni, anche in edifici esistenti riconvertiti.
        </p>
      </>
    ),
    cases: [
      {
        slug: "superstudio-village",
        title: "Superstudio Village - Milano Bovisa",
        caption: "Superstudio Village - Milano Bovisa",
        cover: "/assets/progetto-superstudio.webp",
        alt: "Sala interna con pilastri bianchi e copertura reticolare, Superstudio Village a Milano Bovisa",
        href: "/progetti/ricettivi/superstudio-village",
      },
      {
        slug: "superstudio-maxi",
        title: "Superstudio Maxi - Famagosta",
        caption: "Superstudio Maxi - Famagosta",
        cover: "/assets/superstudio-maxi/antincendio-adro.webp",
        alt: "Sala riunioni con sedie bianche e schermo, Superstudio Maxi a Milano Famagosta",
        href: "/progetti/ricettivi/superstudio-maxi",
      },
    ],
  },
};
