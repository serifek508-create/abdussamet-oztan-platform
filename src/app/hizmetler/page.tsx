import { Metadata } from "next";
import { siteConfig, services } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo-config";
import HizmetlerClient from "./HizmetlerClient";

export const metadata: Metadata = {
  title: "Hizmetler - Profesyonel Seslendirme Çözümleri",
  description: "Reklam seslendirme, tanıtım filmi, sesli kitap, dublaj, eğitim içerikleri ve IVR seslendirme hizmetleri.",
  openGraph: {
    title: `Hizmetler | ${siteConfig.name}`,
    description: "Profesyonel seslendirme hizmetleri: Reklam, tanıtım, sesli kitap, dublaj ve daha fazlası.",
  },
};

export default function HizmetlerPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Hizmetler", url: `${siteConfig.url}/hizmetler` },
        ])}
      />
      {services.map((service) => (
        <JsonLd key={service.id} data={generateServiceSchema(service)} />
      ))}
      <HizmetlerClient />
    </>
  );
}
