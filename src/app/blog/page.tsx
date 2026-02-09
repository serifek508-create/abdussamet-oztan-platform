import { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo-config";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog - Seslendirme Dünyasından Yazılar",
  description: "Seslendirme, dublaj, sesli kitap, voice-over teknikleri ve sektörel gelişmeler hakkında blog yazıları.",
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
        ])}
      />
      <BlogClient />
    </>
  );
}
