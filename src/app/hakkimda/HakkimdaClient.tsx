"use client";

import { motion } from "framer-motion";
import { Mic, BookOpen, Youtube, Newspaper, Award, Globe, CheckCircle } from "lucide-react";
import { biographyData, siteConfig } from "@/data/site-data";

export default function HakkimdaClient() {
  return (
    <>
      {/* Web Version */}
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
              Hakkımda
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Merhaba, Ben <span className="gradient-text">Abdussamet</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              3 dilde (Türkçe-Arapça-İngilizce) profesyonel seslendirmenlik,
              bir yandan da yeni çağın dijital mesleği olan YouTuber&apos;lık yapıyorum!
              Aynı zamanda yerel bir gazetede, haftalık köşe yazısı yazmaktayım.
            </p>
          </motion.div>

          {/* Current Roles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Mic, title: "Seslendirmen", desc: "TR / EN / AR dillerinde profesyonel seslendirme" },
              { icon: BookOpen, title: "Yazar", desc: "Kitap yazarı ve köşe yazarı" },
              { icon: Youtube, title: "YouTuber", desc: "İçerik üreticisi ve dijital medya" },
              { icon: Newspaper, title: "Köşe Yazarı", desc: "Yerel gazetede haftalık köşe yazıları" },
              { icon: Award, title: "Dernek Başkanı", desc: "Risale Ofis İlim ve Kültür Derneği YK Başkanı" },
              { icon: Globe, title: "3 Dil Desteği", desc: "Türkçe, İngilizce ve Arapça" },
            ].map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="neu-card p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 shadow-md">
                  <role.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>
                  {role.title}
                </h3>
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  {role.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* AI stance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="neu-card p-8 text-center gradient-bg-subtle"
          >
            <div className="text-4xl mb-4">🛡️</div>
            <h2 className="text-2xl font-black mb-4" style={{ color: "var(--color-text-primary)" }}>
              %100 Gerçek İnsan Sesi
            </h2>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              Hiçbir yapay zeka seslendirme platformunun ses verisi olarak yer almıyorum
              ve kayıtlarımda hiçbir zaman yapay zeka kullanmıyorum. Çünkü adı üstünde;
              &quot;yapay&quot;! 😉 Yapay zeka, insan değil — insan sesini taklit eden bir yazılım ürünü sadece.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="mt-16">
            <h2 className="text-3xl font-black text-center mb-12" style={{ color: "var(--color-text-primary)" }}>
              Kariyer <span className="gradient-text">Yolculuğu</span>
            </h2>
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: "var(--color-border)" }} />
              {biographyData.milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center mb-8 ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-5/12 ${i % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <div className="neu-card p-5 inline-block">
                      <span className="text-sm font-bold gradient-text">{milestone.year}</span>
                      <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
                        {milestone.text}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-bg shadow-md" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Mic className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-black" style={{ color: "var(--color-text-primary)" }}>
            Abdussamet Öztan
          </h1>
          <div className="flex items-center justify-center gap-1 mt-1">
            <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-500" />
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Doğrulanmış Profil</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl p-4" style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}>
            <h3 className="text-sm font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>Hakkında</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              3 dilde (Türkçe-Arapça-İngilizce) profesyonel seslendirmenlik,
              YouTuber&apos;lık ve yazarlık yapıyorum. Kayıtlarımda %100 gerçek insan sesi kullanıyorum. 🎙️
            </p>
          </div>

          {biographyData.milestones.map((milestone, i) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 rounded-xl p-3"
              style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}
            >
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0 shadow-sm">
                <span className="text-xs font-bold text-white">{milestone.year}</span>
              </div>
              <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {milestone.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
