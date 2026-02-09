"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/site-data";

export default function TestimonialsSection() {
  return (
    <section className="hidden md:block py-24" style={{ background: "var(--color-surface)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "rgba(245, 166, 35, 0.1)", color: "var(--color-gold)" }}
          >
            Müşteri Yorumları
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mb-4" style={{ color: "var(--color-text-primary)" }}>
            Mutlu <span className="gradient-text">Müşteriler</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
            Çalıştığım müşterilerin deneyimlerinden bazı örnekler
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="neu-card p-6 hover:shadow-xl transition-all duration-300"
            >
              <Quote className="w-8 h-8 mb-4 opacity-20" style={{ color: "var(--color-accent)" }} />
              <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                &quot;{item.text}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm gradient-bg"
                >
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                    {item.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                    {item.role}
                  </p>
                </div>
              </div>
              <div className="flex gap-1 mt-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
