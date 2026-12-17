import type { Metadata } from "next";
import AeoArticle, { aeoUrl } from "@/components/AeoArticle";
import { MED_SPAS } from "@/data/industries";

const url = aeoUrl(MED_SPAS);

export const metadata: Metadata = {
  title: MED_SPAS.metaTitle,
  description: MED_SPAS.metaDescription,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "en_US", url, title: MED_SPAS.metaTitle, description: MED_SPAS.metaDescription, siteName: "Digital Mosaic Studios" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function MedSpaMarketingPage() {
  return <AeoArticle page={MED_SPAS} />;
}
