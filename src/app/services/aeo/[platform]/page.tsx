import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AeoArticle, { aeoUrl } from "@/components/AeoArticle";
import { AEO_PLATFORMS, getAeoPlatform } from "@/data/aeo";

export const dynamicParams = false;

export function generateStaticParams() {
  return AEO_PLATFORMS.map((p) => ({ platform: p.slug }));
}

export function generateMetadata({ params }: { params: { platform: string } }): Metadata {
  const page = getAeoPlatform(params.platform);
  if (!page) return {};
  const url = aeoUrl(page);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_US",
      url,
      title: page.metaTitle,
      description: page.metaDescription,
      siteName: "Digital Mosaic Studios",
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default function AeoPlatformPage({ params }: { params: { platform: string } }) {
  const page = getAeoPlatform(params.platform);
  if (!page) notFound();
  return <AeoArticle page={page} />;
}
