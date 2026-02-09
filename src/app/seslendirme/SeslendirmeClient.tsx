"use client";

import { motion } from "framer-motion";
import { audioSamples } from "@/data/site-data";
import AudioPlayer from "@/components/web/AudioPlayer";

export default function SeslendirmeClient() {
  return (
    <>
      {/* Web */}
      <div className="hidden md:block pt-28 pb-20" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}
            >
              Ses Örneklerim
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Türkçe <span className="gradient-text">Seslendirme</span> Örnekleri
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Teslim ettiğim işlerden bazı örnekleri ve ses demolarımı dinleyebilir,
              bilgisayarınıza indirerek paylaşımda bulunabilirsiniz.
            </p>
          </motion.div>

          {audioSamples.map((category, ci) => (
            <div key={category.category} className="mb-12">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-bold mb-6 flex items-center gap-3"
                style={{ color: "var(--color-text-primary)" }}
              >
                <span className="w-1.5 h-8 rounded-full gradient-bg inline-block" />
                {category.category}
              </motion.h2>
              <div className="grid grid-cols-1 gap-4">
                {category.items.map((item) => (
                  <AudioPlayer key={item.title} title={item.title} src={item.src} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <div className="text-center mb-6">
          <h1 className="text-xl font-black" style={{ color: "var(--color-text-primary)" }}>
            🎙️ Ses Örneklerim
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
            Dinle, beğen, indir
          </p>
        </div>

        {audioSamples.map((category) => (
          <div key={category.category} className="mb-6">
            <h2 className="text-sm font-bold mb-3 px-1" style={{ color: "var(--color-text-primary)" }}>
              {category.category}
            </h2>
            <div className="space-y-2">
              {category.items.map((item) => (
                <AudioPlayer key={item.title} title={item.title} src={item.src} compact />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
