"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mic, Play, ArrowRight, Sparkles, Shield } from "lucide-react";
import { heroData, statsData } from "@/data/site-data";

export default function HeroSection() {
  return (
    <section className="hidden md:block relative min-h-screen overflow-hidden" style={{ background: "var(--color-surface)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, var(--color-accent), transparent)" }} />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--color-gold), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--color-accent), transparent)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "var(--color-surface-tertiary)", border: "1px solid var(--color-border)" }}
            >
              <Shield className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                {heroData.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-6">
              <span style={{ color: "var(--color-text-primary)" }}>Profesyonel</span>
              <br />
              <span className="gradient-text">Seslendirme</span>
              <br />
              <span style={{ color: "var(--color-text-primary)" }}>& Dublaj</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "var(--color-text-secondary)" }}>
              {heroData.subheadline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/iletisim"
                className="group gradient-bg text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                {heroData.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/seslendirme"
                className="group px-8 py-4 rounded-2xl font-semibold transition-all hover:scale-105 flex items-center gap-2"
                style={{
                  border: "2px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
              >
                <Play className="w-5 h-5" />
                {heroData.ctaSecondary}
              </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-6 mt-14 pt-8" style={{ borderTop: "1px solid var(--color-border)" }}>
              {statsData.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-black gradient-text">{stat.value}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-96 h-96">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed opacity-20 animate-spin" style={{ borderColor: "var(--color-accent)", animationDuration: "20s" }} />
              <div className="absolute inset-4 rounded-full border-2 border-dashed opacity-15 animate-spin" style={{ borderColor: "var(--color-gold)", animationDuration: "15s", animationDirection: "reverse" }} />
              <div className="absolute inset-8 rounded-full border-2 border-dashed opacity-10 animate-spin" style={{ borderColor: "var(--color-accent)", animationDuration: "25s" }} />

              {/* Center avatar */}
              <div className="absolute inset-12 rounded-full overflow-hidden shadow-2xl">
                <div className="w-full h-full gradient-bg flex items-center justify-center">
                  <Mic className="w-24 h-24 text-white opacity-80" />
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 -right-4 neu-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-2xl">🎙️</span>
                <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>Voice Artist</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-8 -left-4 neu-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-2xl">✍️</span>
                <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>Yazar</span>
              </motion.div>

              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute top-1/2 -right-8 neu-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-2xl">🌍</span>
                <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>3 Dil</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
