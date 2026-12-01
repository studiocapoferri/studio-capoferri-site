/**
 * Google Business Profile reviews snapshot for AI / schema files.
 * Source: Google Maps listing "Studio Capoferri - Ingegneria e Architettura" (Adro).
 * Update when GMB totals change. Do not invent missing review texts.
 */

export const gmbReviewsMeta = {
  ratingValue: 4.9,
  reviewCount: 10,
  bestRating: 5,
  worstRating: 1,
  /** Distribution visible on Maps at capture time */
  distribution: { five: 9, four: 1, three: 0, two: 0, one: 0 },
  sourceUrl:
    "https://www.google.com/maps/place/Studio+Capoferri+-+Ingegneria+e+Architettura/@45.6179772,9.9641795,17z/data=!4m8!3m7!1s0x4781689f7af0d03b:0xf05e95b5cb5391fe!8m2!3d45.6179772!4d9.9641795!9m1!1b1!16s%2Fg%2F1w0p4gwq",
  capturedNote: "Public Google Maps reviews tab; aggregate 4.9 from 10 reviews (9×5★, 1×4★).",
} as const;

export type GmbReview = {
  author: string;
  rating: 4 | 5;
  textIt: string;
  textEn: string;
};

/** Full texts captured from Maps (5 of 10). Remaining reviews: see sourceUrl. */
export const gmbReviewsSample: GmbReview[] = [
  {
    author: "Anna Maria Maffi",
    rating: 5,
    textIt:
      "Ho affidato allo studio Capoferri alcune pratiche riguardanti la mia abitazione, sono soddisfatta della serietà e competenza. Consigliatissimi.",
    textEn:
      "I entrusted Studio Capoferri with several matters concerning my home. I am satisfied with their seriousness and competence. Highly recommended.",
  },
  {
    author: "AALL BBB",
    rating: 5,
    textIt:
      "Hanno curato la ristrutturazione di casa mia: precisi, affidabili, chiari in tutti i passaggi. Consigliatissimi!",
    textEn:
      "They handled the renovation of my house: precise, reliable and clear at every step. Highly recommended!",
  },
  {
    author: "Gaia Bresciani",
    rating: 5,
    textIt:
      "Ho contattato lo Studio Capoferri per delle pratiche riguardanti la mia abitazione. Non posso che essere soddisfatta della serietà e professionalità dello studio tecnico.",
    textEn:
      "I contacted Studio Capoferri for matters concerning my home. I could not be more satisfied with the seriousness and professionalism of the practice.",
  },
  {
    author: "Mattia Pegoraro",
    rating: 5,
    textIt:
      "Collaboriamo con lo Studio Capoferri per studi di progettazione in merito allo sviluppo del processo produttivo ed incremento della sicurezza, altamente raccomandato.",
    textEn:
      "We work with Studio Capoferri on design studies for production-process development and safety improvements — highly recommended.",
  },
  {
    author: "Luca Damioli",
    rating: 5,
    textIt: "Ottimo sia dal punto di vista del supporto tecnico che dalla collaborazione umana",
    textEn: "Excellent both for technical support and for the human side of the collaboration.",
  },
];

export function gmbAggregateRatingJsonLd() {
  return {
    "@type": "AggregateRating",
    ratingValue: gmbReviewsMeta.ratingValue,
    reviewCount: gmbReviewsMeta.reviewCount,
    bestRating: gmbReviewsMeta.bestRating,
    worstRating: gmbReviewsMeta.worstRating,
  };
}
