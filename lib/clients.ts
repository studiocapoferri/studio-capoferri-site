export type ClientLogo = {
  id: string;
  name: string;
  src: string;
  href: string;
  altIt: string;
  altEn: string;
  /** Intrinsic display width hint at ~32px height */
  width: number;
  height: number;
};

/**
 * Optical order: compact marks break up wide wordmarks.
 * Row ends: Baroni / Prismac (flush with header EN).
 * Parked local: Magnetti, Pezt Co., Cre System, ST Performance.
 * Fonderie Ariotti: autorizzazione scritta 03/11/2026 (sito + LinkedIn, senza alterazioni).
 */
export const homeClients: ClientLogo[] = [
  {
    id: "tecnoprogetti",
    name: "Tecnoprogetti",
    src: "/assets/clienti/tecnoprogetti.webp",
    href: "https://www.tecnoprogetti.org/",
    altIt: "Logo Tecnoprogetti",
    altEn: "Tecnoprogetti logo",
    width: 552,
    height: 110,
  },
  {
    id: "fonderie-ariotti",
    name: "Fonderie Ariotti",
    src: "/assets/clienti/fonderie-ariotti.svg",
    href: "https://www.fonderieariotti.com/",
    altIt: "Logo Fonderie Ariotti",
    altEn: "Fonderie Ariotti logo",
    width: 400,
    height: 47,
  },
  {
    id: "pb-srl",
    name: "PB S.r.l. Carpenteria",
    src: "/assets/clienti/pb-srl.webp",
    href: "https://www.pbsrlcarpenteria.com/",
    altIt: "Logo PB S.r.l. Carpenteria",
    altEn: "PB S.r.l. Carpenteria logo",
    width: 400,
    height: 227,
  },
  {
    id: "muzzolon",
    name: "Muzzolon Industries",
    src: "/assets/clienti/muzzolon-full.webp",
    href: "https://muzzolonindustries.com/",
    altIt: "Logo Muzzolon Industries",
    altEn: "Muzzolon Industries logo",
    width: 1200,
    height: 1168,
  },
  {
    id: "superstudio",
    name: "Superstudio",
    src: "/assets/clienti/superstudio.svg",
    href: "https://www.superstudio.it/",
    altIt: "Logo Superstudio",
    altEn: "Superstudio logo",
    width: 168,
    height: 32,
  },
  {
    id: "baroni",
    name: "Carpenteria Baroni",
    src: "/assets/clienti/baroni-mark.webp",
    href: "https://www.carpenteriabaroni.it/",
    altIt: "Logo Carpenteria Baroni",
    altEn: "Carpenteria Baroni logo",
    width: 188,
    height: 220,
  },
  {
    id: "steelera",
    name: "Steelera",
    src: "/assets/clienti/steelera.webp",
    href: "https://steelera.it/",
    altIt: "Logo Steelera",
    altEn: "Steelera logo",
    width: 800,
    height: 297,
  },
  {
    id: "spinelli",
    name: "Spinelli S.r.l.",
    src: "/assets/clienti/spinelli.webp",
    href: "https://spinellisrl.eu/",
    altIt: "Logo Spinelli S.r.l.",
    altEn: "Spinelli S.r.l. logo",
    width: 160,
    height: 32,
  },
  {
    id: "gp-piazzon",
    name: "G.P. DI PIAZZON S.R.L.",
    src: "/assets/clienti/gp-piazzon.webp",
    href: "https://gpdipiazzon.it/",
    altIt: "Logo G.P. DI PIAZZON S.R.L.",
    altEn: "G.P. DI PIAZZON S.R.L. logo",
    width: 512,
    height: 512,
  },
  {
    id: "tecnosida",
    name: "Tecnosida",
    src: "/assets/clienti/tecnosida.webp",
    href: "https://www.tecnosida.it/",
    altIt: "Logo Tecnosida",
    altEn: "Tecnosida logo",
    width: 800,
    height: 188,
  },
  {
    id: "arcameccanica",
    name: "AR.CA Meccanica",
    src: "/assets/clienti/arcameccanica.webp",
    href: "https://www.arcameccanica.com/",
    altIt: "Logo AR.CA Meccanica",
    altEn: "AR.CA Meccanica logo",
    width: 720,
    height: 215,
  },
  {
    id: "prismac",
    name: "Prismac",
    src: "/assets/clienti/prismac.webp",
    href: "https://www.prismacsrl.it/",
    altIt: "Logo Prismac",
    altEn: "Prismac logo",
    width: 350,
    height: 71,
  },
  {
    id: "cibin",
    name: "Cibin Studio7",
    src: "/assets/clienti/cibin.webp",
    href: "https://www.studiocibin.com/",
    altIt: "Logo Cibin Studio7",
    altEn: "Cibin Studio7 logo",
    width: 119,
    height: 140,
  },
  {
    id: "roversi",
    name: "Roversi Scale",
    src: "/assets/clienti/roversi.webp",
    href: "https://www.roversiscale.it/",
    altIt: "Logo Roversi Scale",
    altEn: "Roversi Scale logo",
    width: 612,
    height: 168,
  },
];
