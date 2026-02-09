"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Send, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { siteConfig } from "@/data/site-data";

export default function IletisimClient() {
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
              İletişim
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Benimle <span className="gradient-text">İletişime</span> Geçin
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Sorularınız ve her türlü eleştiri, öneri ve görüşlerinizi benimle paylaşabilirsiniz.
              Ücretsiz demo kaydı için hemen yazın!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="neu-card p-8"
            >
              <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
                Mesaj Gönderin
              </h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
                    Adınız *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-accent)]"
                    style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }}
                    placeholder="Adınızı girin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
                    E-posta *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-accent)]"
                    style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }}
                    placeholder="E-posta adresinizi girin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
                    Konu
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-accent)]"
                    style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }}
                    placeholder="Mesaj konusu"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
                    Mesajınız *
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-[var(--color-accent)] resize-none"
                    style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }}
                    placeholder="Mesajınızı yazın..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full gradient-bg text-white py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Gönder
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="neu-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-md">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Telefon / WhatsApp</p>
                  <p className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>{siteConfig.phone}</p>
                </div>
              </div>

              <div className="neu-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-md">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>E-posta</p>
                  <p className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>info@abdussametoztan.com</p>
                </div>
              </div>

              <div className="neu-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-md">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Konum</p>
                  <p className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>Kütahya, Türkiye</p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/902746060996"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 rounded-xl font-semibold text-center text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                style={{ background: "#25D366" }}
              >
                <div className="flex items-center justify-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp ile Yaz
                </div>
              </a>

              {/* Social */}
              <div className="neu-card p-6">
                <h3 className="font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>Sosyal Medya</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: "Facebook", icon: Facebook, href: siteConfig.social.facebook, color: "#1877F2" },
                    { name: "Instagram", icon: Instagram, href: siteConfig.social.instagram, color: "#E4405F" },
                    { name: "Twitter", icon: Twitter, href: siteConfig.social.twitter, color: "#1DA1F2" },
                    { name: "YouTube", icon: Youtube, href: siteConfig.social.youtube, color: "#FF0000" },
                  ].map(({ name, icon: Icon, href, color }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-xl transition-all hover:scale-105"
                      style={{ background: "var(--color-surface-secondary)" }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} />
                      <span className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                        {name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <div className="text-center mb-6">
          <h1 className="text-xl font-black" style={{ color: "var(--color-text-primary)" }}>
            💬 İletişim
          </h1>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
            Size nasıl yardımcı olabilirim?
          </p>
        </div>

        <div className="space-y-3">
          <a
            href="https://wa.me/902746060996"
            className="flex items-center gap-3 p-4 rounded-2xl text-white"
            style={{ background: "#25D366" }}
          >
            <MessageCircle className="w-6 h-6" />
            <div>
              <p className="font-semibold text-sm">WhatsApp</p>
              <p className="text-xs opacity-80">Hemen yaz, hızlı cevap al</p>
            </div>
          </a>

          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-3 p-4 rounded-2xl"
            style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}
          >
            <Phone className="w-6 h-6" style={{ color: "var(--color-accent)" }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>Telefon</p>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{siteConfig.phone}</p>
            </div>
          </a>

          <a
            href="mailto:info@abdussametoztan.com"
            className="flex items-center gap-3 p-4 rounded-2xl"
            style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}
          >
            <Mail className="w-6 h-6" style={{ color: "var(--color-accent)" }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>E-posta</p>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>info@abdussametoztan.com</p>
            </div>
          </a>

          <div className="flex gap-3 pt-2">
            {[
              { icon: Facebook, href: siteConfig.social.facebook, color: "#1877F2" },
              { icon: Instagram, href: siteConfig.social.instagram, color: "#E4405F" },
              { icon: Twitter, href: siteConfig.social.twitter, color: "#1DA1F2" },
              { icon: Youtube, href: siteConfig.social.youtube, color: "#FF0000" },
            ].map(({ icon: Icon, href, color }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
