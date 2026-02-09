import HeroSection from "@/components/web/HeroSection";
import ServicesSection from "@/components/web/ServicesSection";
import TestimonialsSection from "@/components/web/TestimonialsSection";
import CTASection from "@/components/web/CTASection";
import MobileProfile from "@/components/mobile/MobileProfile";
import JsonLd from "@/components/seo/JsonLd";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/lib/seo-config";
import { siteConfig } from "@/data/site-data";

const faqs = [
  {
    question: "Seslendirme hizmetiniz ne kadar sürede teslim edilir?",
    answer: "Projenin büyüklüğüne göre değişmekle birlikte, standart projeler 24-48 saat içinde teslim edilir. Acil projeler için aynı gün teslimat mümkündür.",
  },
  {
    question: "Hangi dillerde seslendirme yapıyorsunuz?",
    answer: "Türkçe, İngilizce ve Arapça dillerinde profesyonel seslendirme hizmeti sunuyorum.",
  },
  {
    question: "Yapay zeka sesi kullanıyor musunuz?",
    answer: "Hayır, hiçbir yapay zeka seslendirme platformunun ses verisi olarak yer almıyorum ve kayıtlarımda hiçbir zaman yapay zeka kullanmıyorum. %100 gerçek insan sesi garantisi sunuyorum.",
  },
  {
    question: "Ücretsiz demo kaydı alabilir miyim?",
    answer: "Evet! Size özel fiyat teklifim ve kendi metninizle ücretsiz demo kaydı için WhatsApp veya iletişim formundan bana ulaşabilirsiniz.",
  },
  {
    question: "Stüdyo ortamınız nasıl?",
    answer: "Kayıtlarımı, profesyonel olarak izole edilmiş ev stüdyomda profesyonel kayıt ekipmanlarımla almaktayım. Yüksek kaliteli ses kaydı garantisi sunuyorum.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={generateFAQSchema(faqs)} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Ana Sayfa", url: siteConfig.url },
        ])}
      />

      {/* Web Version */}
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />

      {/* FAQ Section - Web only */}
      <section className="hidden md:block py-24" style={{ background: "var(--color-surface-secondary)" }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}
            >
              Sıkça Sorulan Sorular
            </span>
            <h2 className="text-4xl lg:text-5xl font-black mb-4" style={{ color: "var(--color-text-primary)" }}>
              Merak <span className="gradient-text">Edilenler</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="neu-card p-6 group cursor-pointer">
                <summary
                  className="text-lg font-semibold list-none flex items-center justify-between"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {faq.question}
                  <span className="text-2xl transition-transform group-open:rotate-45" style={{ color: "var(--color-accent)" }}>
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      {/* Mobile Version */}
      <MobileProfile />
    </>
  );
}
