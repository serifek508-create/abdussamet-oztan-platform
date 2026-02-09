"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";

const blogPosts = [
  {
    title: "Profesyonel Seslendirme Nedir? Kapsamlı Rehber",
    excerpt: "Seslendirme dünyasına adım atmak isteyenler ve profesyonel seslendirme hizmeti arayanlar için kapsamlı bir rehber.",
    category: "Seslendirme",
    readTime: "8 dk",
    date: "2024",
    slug: "#",
  },
  {
    title: "Sesli Kitap Seslendirme: Teknikler ve İpuçları",
    excerpt: "Sesli kitap seslendirmede dikkat edilmesi gereken teknikler, tonlama ve karakter sesi oluşturma ipuçları.",
    category: "Sesli Kitap",
    readTime: "6 dk",
    date: "2024",
    slug: "#",
  },
  {
    title: "Yapay Zeka vs Gerçek İnsan Seslendirme",
    excerpt: "Yapay zeka seslendirme ile gerçek insan seslendirme arasındaki farklar ve neden gerçek insan sesini tercih etmelisiniz.",
    category: "Sektör",
    readTime: "5 dk",
    date: "2024",
    slug: "#",
  },
  {
    title: "Reklam Seslendirme: Etkili Bir Reklam Sesi Nasıl Olmalı?",
    excerpt: "TV, radyo ve dijital reklamlarda etkili seslendirme nasıl yapılır? Markanızın sesini oluşturmanın ipuçları.",
    category: "Reklam",
    readTime: "7 dk",
    date: "2024",
    slug: "#",
  },
  {
    title: "Ev Stüdyosu Kurulumu: Başlangıç Rehberi",
    excerpt: "Profesyonel ses kaydı için ev stüdyosu nasıl kurulur? Ekipman önerileri ve akustik düzenleme ipuçları.",
    category: "Teknik",
    readTime: "10 dk",
    date: "2024",
    slug: "#",
  },
  {
    title: "Türkçe Seslendirme Sektörü: 2024 Trendleri",
    excerpt: "Türkiye ve dünya genelinde seslendirme sektöründeki son trendler, fırsatlar ve gelecek öngörüleri.",
    category: "Sektör",
    readTime: "6 dk",
    date: "2024",
    slug: "#",
  },
];

export default function BlogClient() {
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
              Blog
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Seslendirme <span className="gradient-text">Dünyası</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Seslendirme, dublaj, sesli kitap ve sektörel gelişmeler hakkında yazılar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="neu-card p-6 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}>
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold mb-3 group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-primary)" }}>
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: "var(--color-text-secondary)" }}>
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: "var(--color-accent)" }}>
                  Devamını Oku <ArrowRight className="w-4 h-4" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <h1 className="text-xl font-black text-center mb-6" style={{ color: "var(--color-text-primary)" }}>
          📝 Blog
        </h1>
        <div className="space-y-3">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-2xl"
              style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}>
                  {post.category}
                </span>
                <span className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>{post.readTime}</span>
              </div>
              <h2 className="text-sm font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>{post.title}</h2>
              <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{post.excerpt}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
