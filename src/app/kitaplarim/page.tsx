import { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import KitaplarClient from "./KitaplarClient";

export const metadata: Metadata = {
  title: "Kitaplarım",
  description: "Abdussamet Öztan'ın yayınlanmış kitapları. Kendimi Boşlukta Hissediyorum ve diğer eserler.",
};

export default function KitaplarPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Kitaplarım", url: `${siteConfig.url}/kitaplarim` },
        ])}
      />
      <KitaplarClient />
    </>
  );
}
