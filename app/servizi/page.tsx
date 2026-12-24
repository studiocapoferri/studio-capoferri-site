import type { Metadata } from "next";
import { LocalizedServicesPageContent } from "@/components/pages/LocalizedServicesPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Calcolo strutturale e direzione lavori",
  description:
    "Calcolo di strutture in acciaio, cemento armato e muratura: disegni d'officina e direzione lavori strutturale a Brescia e in Lombardia.",
  path: "/servizi",
  keywords: [
    "progettazione strutturale imprese generali",
    "general contractor Brescia",
    "disegni d'officina Lombardia",
    "direzione lavori strutturale Brescia",
  ],
});

export default function ServiziPage() {
  return <LocalizedServicesPageContent />;
}
