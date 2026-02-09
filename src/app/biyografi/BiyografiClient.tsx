"use client";

import { motion } from "framer-motion";
import { biographyData } from "@/data/site-data";
import { GraduationCap, Briefcase } from "lucide-react";

export default function BiyografiClient() {
  return (
    <>
      {/* Web */}
      <div className="hidden md:block pt-28 pb-20" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              <span className="gradient-text">Biyografi</span>
            </h1>
            <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
              {biographyData.birthYear} yılında {biographyData.birthPlace}&apos;da dünyaya gözlerini açtı.
            </p>
          </motion.div>

          {/* Education */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--color-text-primary)" }}>
              <GraduationCap className="w-6 h-6" style={{ color: "var(--color-accent)" }} />
              Eğitim
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {biographyData.education.map((edu) => (
                <div key={edu.title} className="neu-card p-6">
                  <span className="text-sm font-bold gradient-text">{edu.year}</span>
                  <h3 className="text-lg font-bold mt-2" style={{ color: "var(--color-text-primary)" }}>
                    {edu.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    {edu.department} – {edu.degree}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Current Roles */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: "var(--color-text-primary)" }}>
              <Briefcase className="w-6 h-6" style={{ color: "var(--color-accent)" }} />
              Güncel Görevler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {biographyData.currentRoles.map((role, i) => (
                <motion.div
                  key={role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="neu-card p-5 flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full gradient-bg shrink-0" />
                  <span className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>{role}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <h1 className="text-xl font-black text-center mb-6" style={{ color: "var(--color-text-primary)" }}>
          📜 Biyografi
        </h1>
        <div className="space-y-3">
          {biographyData.education.map((edu) => (
            <div key={edu.title} className="p-4 rounded-2xl" style={{ background: "var(--color-surface-secondary)", border: "1px solid var(--color-border)" }}>
              <span className="text-xs font-bold gradient-text">{edu.year}</span>
              <h3 className="text-sm font-bold mt-1" style={{ color: "var(--color-text-primary)" }}>{edu.title}</h3>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{edu.department}</p>
            </div>
          ))}
          {biographyData.currentRoles.map((role) => (
            <div key={role} className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--color-surface-secondary)" }}>
              <div className="w-1.5 h-1.5 rounded-full gradient-bg shrink-0" />
              <span className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{role}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
