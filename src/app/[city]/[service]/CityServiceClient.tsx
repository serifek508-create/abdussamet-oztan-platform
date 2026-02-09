"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Mic,
  Phone,
  ArrowRight,
  CheckCircle,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { siteConfig, cities, servicesSEO } from "@/data/site-data";
import { useState } from "react";

interface CityServiceClientProps {
  cityName: string;
  citySlug: string;
  serviceName: string;
  serviceSlug: string;
  faqItems: { question: string; answer: string }[];
}

export default function CityServiceClient({
  cityName,
  citySlug,
  serviceName,
  serviceSlug,
  faqItems,
}: CityServiceClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const benefits = [
    "Profesyonel ev stüdyosu ile yüksek kalite ses kaydı",
    "24-48 saat içinde hızlı teslimat",
    "Sınırsız revizyon hakkı",
    "15+ yıl sektör deneyimi",
    "1500+ tamamlanmış proje",
    "Türkiye genelinde uzaktan hizmet",
  ];

  const otherCities = cities.filter((c) => c.slug !== citySlug).slice(0, 6);
  const otherServices = servicesSEO.filter((s) => s.slug !== serviceSlug).slice(0, 5);

  return (
    <>
      {/* Web */}
      <div className="hidden md:block pt-28 pb-20" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-5xl mx-auto px-6">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="w-5 h-5" style={{ color: "var(--color-accent)" }} />
              <span className="text-sm font-medium" style={{ color: "var(--color-accent)" }}>
                {cityName}
              </span>
            </div>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              {cityName} <span className="gradient-text">{serviceName}</span>
            </h1>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              {cityName} bölgesinde profesyonel {serviceName.toLowerCase()} hizmeti arıyorsanız doğru
              yerdesiniz. {siteConfig.name}, 15 yılı aşkın deneyimiyle {cityName} ve tüm
              Türkiye&apos;ye hizmet vermektedir.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="neu-card p-8 mb-12"
          >
            <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
              Neden {siteConfig.name}?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#22c55e" }} />
                  <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{b}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12" style={{ color: "var(--color-text-secondary)" }}>
            <h2 style={{ color: "var(--color-text-primary)" }}>
              {cityName} {serviceName} Hizmeti
            </h2>
            <p>
              {siteConfig.name}, {cityName} bölgesinde profesyonel {serviceName.toLowerCase()} hizmeti
              sunmaktadır. Modern ev stüdyomuz ve profesyonel ekipmanlarımızla, {cityName} ve çevresindeki
              firmalar, ajanslar ve bireysel müşterilerimize en kaliteli ses prodüksiyonu hizmetini
              sunuyoruz.
            </p>
            <p>
              Reklam filmleri, tanıtım videoları, kurumsal sunumlar, sesli kitaplar, podcast&apos;ler ve daha
              birçok alanda {cityName} müşterilerimize hizmet veriyoruz. Uzaktan çalışma imkânımız
              sayesinde dünyanın her yerinden sipariş alabiliyoruz.
            </p>
            <h3 style={{ color: "var(--color-text-primary)" }}>
              {cityName} İçin {serviceName} Sürecimiz
            </h3>
            <ol>
              <li>İhtiyaç analizi ve metin incelemesi</li>
              <li>Demo kayıt ve onay süreci</li>
              <li>Profesyonel stüdyo kaydı</li>
              <li>Post-prodüksiyon ve mastering</li>
              <li>Teslimat ve revizyon</li>
            </ol>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
              Sık Sorulan Sorular
            </h2>
            <div className="space-y-3">
              {faqItems.map((faq, i) => (
                <div key={i} className="neu-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-5 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="w-5 h-5 shrink-0 transition-transform"
                      style={{
                        color: "var(--color-text-muted)",
                        transform: openFaq === i ? "rotate(180deg)" : "rotate(0)",
                      }}
                    />
                  </button>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="px-5 pb-5"
                    >
                      <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center neu-card p-10 gradient-border">
            <Mic className="w-10 h-10 mx-auto mb-4" style={{ color: "var(--color-accent)" }} />
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--color-text-primary)" }}>
              {cityName} İçin Teklif Alın
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--color-text-secondary)" }}>
              {serviceName} projeniz için hemen iletişime geçin.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
              >
                <Phone className="w-4 h-4" />
                İletişim
              </Link>
            </div>
          </div>

          {/* Internal Links */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>
                Diğer Şehirlerde {serviceName}
              </h3>
              <div className="flex flex-wrap gap-2">
                {otherCities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}/${serviceSlug}`}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:scale-105"
                    style={{ background: "var(--color-surface-secondary)", color: "var(--color-text-secondary)" }}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>
                {cityName} Diğer Hizmetler
              </h3>
              <div className="flex flex-wrap gap-2">
                {otherServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${citySlug}/${s.slug}`}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:scale-105"
                    style={{ background: "var(--color-surface-secondary)", color: "var(--color-text-secondary)" }}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <div className="flex items-center justify-center gap-1 mb-3">
          <MapPin className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
          <span className="text-xs font-medium" style={{ color: "var(--color-accent)" }}>{cityName}</span>
        </div>
        <h1 className="text-lg font-black text-center mb-4" style={{ color: "var(--color-text-primary)" }}>
          {cityName} {serviceName}
        </h1>
        <p className="text-xs text-center mb-6" style={{ color: "var(--color-text-secondary)" }}>
          {cityName} profesyonel {serviceName.toLowerCase()} hizmeti
        </p>

        <div className="space-y-2 mb-6">
          {benefits.slice(0, 4).map((b) => (
            <div key={b} className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--color-surface-secondary)" }}>
              <CheckCircle className="w-4 h-4 shrink-0" style={{ color: "#22c55e" }} />
              <span className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{b}</span>
            </div>
          ))}
        </div>

        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          className="block text-center bg-green-500 text-white py-3 rounded-xl text-sm font-semibold shadow-md mb-3"
        >
          WhatsApp ile İletişim
        </a>
        <Link
          href="/iletisim"
          className="block text-center gradient-bg text-white py-3 rounded-xl text-sm font-semibold shadow-md"
        >
          Teklif Al
        </Link>

        {/* FAQ Mobile */}
        <div className="mt-8 space-y-2">
          {faqItems.map((faq, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--color-border)" }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-3 flex items-center justify-between text-left"
              >
                <span className="text-xs font-semibold" style={{ color: "var(--color-text-primary)" }}>{faq.question}</span>
                <ChevronDown
                  className="w-4 h-4 shrink-0"
                  style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0)" }}
                />
              </button>
              {openFaq === i && (
                <div className="px-3 pb-3">
                  <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="mt-6">
          <h3 className="text-xs font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>Diğer Şehirler</h3>
          <div className="flex flex-wrap gap-1.5">
            {otherCities.map((c) => (
              <Link key={c.slug} href={`/${c.slug}/${serviceSlug}`} className="px-2 py-1 rounded-md text-[10px]" style={{ background: "var(--color-surface-secondary)", color: "var(--color-text-muted)" }}>
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
