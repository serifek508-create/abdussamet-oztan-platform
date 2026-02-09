import { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import SeslendirmeClient from "./SeslendirmeClient";

export const metadata: Metadata = {
  title: "Türkçe Seslendirme Örnekleri",
  description: "Profesyonel Türkçe seslendirme örnekleri, ses demoları ve showreel. Reklam, tanıtım, sesli kitap ve daha fazlası.",
  openGraph: {
    title: `Türkçe Seslendirme Örnekleri | ${siteConfig.name}`,
    description: "Profesyonel Türkçe seslendirme örneklerini dinleyin ve projeleriniz için referans alın.",
  },
};

export default function SeslendirmePage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Seslendirme Örnekleri", url: `${siteConfig.url}/seslendirme` },
        ])}
      />
      <SeslendirmeClient />
    </>
  );
}
