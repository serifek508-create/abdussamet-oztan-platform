import { Metadata } from "next";
import { siteConfig, biographyData } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import BiyografiClient from "./BiyografiClient";

export const metadata: Metadata = {
  title: "Biyografi",
  description: `${siteConfig.name} biyografisi. 1986 Kütahya doğumlu, profesyonel seslendirmen ve yazar.`,
};

export default function BiyografiPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Biyografi", url: `${siteConfig.url}/biyografi` },
        ])}
      />
      <BiyografiClient />
    </>
  );
}
