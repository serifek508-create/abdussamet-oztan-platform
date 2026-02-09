import { Metadata } from "next";
import { siteConfig, biographyData } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import HakkimdaClient from "./HakkimdaClient";

export const metadata: Metadata = {
  title: "Hakkımda",
  description: `${siteConfig.name} - 3 dilde profesyonel seslendirmenlik, YouTuber ve yazar. 2013'ten beri seslendirme sektöründe.`,
  openGraph: {
    title: `Hakkımda | ${siteConfig.name}`,
    description: `${siteConfig.name} hakkında bilgi edinin. Profesyonel seslendirmen, yazar ve içerik üreticisi.`,
  },
};

export default function HakkimdaPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Hakkımda", url: `${siteConfig.url}/hakkimda` },
        ])}
      />
      <HakkimdaClient />
    </>
  );
}
