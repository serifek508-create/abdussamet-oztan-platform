"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Megaphone, Film, BookOpen, Languages, GraduationCap, Phone, ArrowRight, Check
} from "lucide-react";
import { services } from "@/data/site-data";

const iconMap: Record<string, React.ElementType> = {
  Megaphone, Film, BookOpen, Languages, GraduationCap, Phone,
};

export default function HizmetlerClient() {
  return (
    <>
      {/* Web */}
      <div className="hidden md:block pt-28 pb-20" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}
            >
              Hizmetlerim
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Profesyonel <span className="gradient-text">Seslendirme</span> Hizmetleri
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Her türlü seslendirme projeniz için kaliteli, hızlı ve profesyonel çözümler.
            </p>
          </motion.div>

          <div className="space-y-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Megaphone;
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="neu-card p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shrink-0 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
                        {service.title}
                      </h2>
                      <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500 shrink-0" />
                        <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-right">
                    <Link
                      href="/iletisim"
                      className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                    >
                      Teklif Al <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <div className="text-center mb-6">
          <h1 className="text-xl font-black" style={{ color: "var(--color-text-primary)" }}>
            💼 Hizmetlerim
          </h1>
        </div>
        <div className="space-y-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Megaphone;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl p-4"
                style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs mb-3" style={{ color: "var(--color-text-secondary)" }}>
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {service.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{ background: "var(--color-surface-tertiary)", color: "var(--color-text-muted)" }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}
