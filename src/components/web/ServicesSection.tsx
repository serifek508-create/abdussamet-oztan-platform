"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Megaphone,
  Film,
  BookOpen,
  Languages,
  GraduationCap,
  Phone,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/site-data";

const iconMap: Record<string, React.ElementType> = {
  Megaphone,
  Film,
  BookOpen,
  Languages,
  GraduationCap,
  Phone,
};

export default function ServicesSection() {
  return (
    <section className="hidden md:block py-24" style={{ background: "var(--color-surface-secondary)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}
          >
            Hizmetlerim
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mb-4" style={{ color: "var(--color-text-primary)" }}>
            Profesyonel <span className="gradient-text">Seslendirme</span> Çözümleri
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
            Her türlü seslendirme projeniz için kaliteli, hızlı ve profesyonel çözümler sunuyorum.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Megaphone;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group neu-card p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--color-text-primary)" }}>
                  {service.title}
                </h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: "var(--color-surface-tertiary)", color: "var(--color-text-secondary)" }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/hizmetler#${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                  style={{ color: "var(--color-accent)" }}
                >
                  Detayları Gör
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
