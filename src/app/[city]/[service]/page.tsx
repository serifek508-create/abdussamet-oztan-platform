import { Metadata } from "next";
import { siteConfig, cities, servicesSEO } from "@/data/site-data";
import JsonLd from "@/components/seo/JsonLd";
import {
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
  generateFAQSchema,
} from "@/lib/seo-config";
import CityServiceClient from "./CityServiceClient";

type Props = {
  params: Promise<{ city: string; service: string }>;
};

export async function generateStaticParams() {
  const params: { city: string; service: string }[] = [];
  cities.forEach((city) => {
    servicesSEO.forEach((service) => {
      params.push({ city: city.slug, service: service.slug });
    });
  });
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, service } = await params;
  const cityData = cities.find((c) => c.slug === city);
  const serviceData = servicesSEO.find((s) => s.slug === service);

  if (!cityData || !serviceData) {
    return { title: "Sayfa Bulunamadı" };
  }

  const title = `${cityData.name} ${serviceData.name} | ${siteConfig.name}`;
  const description = `${cityData.name} profesyonel ${serviceData.name.toLowerCase()} hizmeti. ${siteConfig.name} ile ${cityData.name} bölgesinde kurumsal seslendirme, reklam seslendirme, dublaj ve sesli kitap hizmetleri.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/${city}/${service}`,
      siteName: siteConfig.name,
      type: "website",
    },
    alternates: {
      canonical: `${siteConfig.url}/${city}/${service}`,
    },
  };
}

export default async function CityServicePage({ params }: Props) {
  const { city, service } = await params;
  const cityData = cities.find((c) => c.slug === city);
  const serviceData = servicesSEO.find((s) => s.slug === service);

  if (!cityData || !serviceData) {
    return <div className="pt-28 text-center">Sayfa bulunamadı</div>;
  }

  const faqItems = [
    {
      question: `${cityData.name} seslendirme hizmeti fiyatları ne kadar?`,
      answer: `${cityData.name} ${serviceData.name.toLowerCase()} fiyatları projenin kapsamına, süresine ve kullanım alanına göre değişmektedir. Detaylı fiyat bilgisi için bizimle iletişime geçin.`,
    },
    {
      question: `${cityData.name} bölgesinde ${serviceData.name.toLowerCase()} yaptırabilir miyim?`,
      answer: `Evet! Profesyonel ev stüdyomuz sayesinde ${cityData.name} ve tüm Türkiye genelinde uzaktan ${serviceData.name.toLowerCase()} hizmeti sunuyoruz.`,
    },
    {
      question: `${serviceData.name} için teslimat süresi ne kadar?`,
      answer: `Standart projeler 24-48 saat içinde teslim edilir. Acil projeler için aynı gün teslimat seçeneğimiz mevcuttur.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={generateServiceSchema({
          title: `${cityData.name} ${serviceData.name}`,
          description: `${cityData.name} profesyonel ${serviceData.name.toLowerCase()} hizmeti. ${siteConfig.name} güvencesiyle.`,
          id: `${city}-${service}`,
        })}
      />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
          { name: serviceData.name, url: `${siteConfig.url}/hizmetler` },
          {
            name: `${cityData.name} ${serviceData.name}`,
            url: `${siteConfig.url}/${city}/${service}`,
          },
        ])}
      />
      <JsonLd data={generateLocalBusinessSchema(cityData.name, serviceData.name)} />
      <JsonLd data={generateFAQSchema(faqItems)} />
      <CityServiceClient
        cityName={cityData.name}
        citySlug={cityData.slug}
        serviceName={serviceData.name}
        serviceSlug={serviceData.slug}
        faqItems={faqItems}
      />
    </>
  );
}
