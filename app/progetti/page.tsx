import type { Metadata } from "next";
import { LocalizedProjectsPageContent } from "@/components/pages/LocalizedProjectsIndexPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ville, capannoni e spazi per eventi",
  description:
    "Ville in acciaio, capannoni industriali e spazi per eventi progettati dallo studio ad Adro (BS).",
  path: "/progetti",
});

export default function ProgettiPage() {
  return <LocalizedProjectsPageContent />;
}
