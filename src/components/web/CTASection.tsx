"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="hidden md:block py-24 relative overflow-hidden" style={{ background: "var(--color-surface-secondary)" }}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full" style={{ background: "var(--color-accent)" }} />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full" style={{ background: "var(--color-gold)" }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: "rgba(233, 69, 96, 0.1)" }}>
            <Sparkles className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--color-accent)" }}>
              Ücretsiz Demo Kaydı
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
            Projeniz İçin <span className="gradient-text">Özel Fiyat</span> Teklifi Alın
          </h2>

          <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
            Size özel fiyat teklifim ve kendi metninizle ücretsiz demo kaydınız için,
            bana yazmaktan çekinmeyin! 😉
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/iletisim"
              className="group gradient-bg text-white px-10 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-3 text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Ücretsiz Teklif Al
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/902746060996"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 rounded-2xl font-semibold transition-all hover:scale-105 flex items-center gap-3 text-lg"
              style={{ background: "#25D366", color: "white" }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 00.913.913l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.599-.8-6.369-2.147l-.44-.347-3.095 1.038 1.038-3.095-.347-.44A9.958 9.958 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
