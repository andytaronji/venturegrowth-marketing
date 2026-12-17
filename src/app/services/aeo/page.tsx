import type { Metadata } from "next";
import AeoArticle, { aeoUrl } from "@/components/AeoArticle";
import { AEO_HUB } from "@/data/aeo";

const url = aeoUrl(AEO_HUB);

export const metadata: Metadata = {
  title: AEO_HUB.metaTitle,
  description: AEO_HUB.metaDescription,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "en_US",
    url,
    title: AEO_HUB.metaTitle,
    description: AEO_HUB.metaDescription,
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function AeoHubPage() {
  return <AeoArticle page={AEO_HUB} />;
}
