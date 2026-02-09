import { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import IletisimClient from "./IletisimClient";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Abdussamet Öztan ile iletişime geçin. Seslendirme projeleriniz için ücretsiz teklif ve demo kaydı alın.",
  openGraph: {
    title: `İletişim | ${siteConfig.name}`,
    description: "Seslendirme projeleriniz için iletişime geçin, ücretsiz demo kaydı talep edin.",
  },
};

export default function IletisimPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "İletişim", url: `${siteConfig.url}/iletisim` },
        ])}
      />
      <IletisimClient />
    </>
  );
}
