"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, Mic, BookOpen, Star, Play } from "lucide-react";

const tabs = [
  { id: "posts", label: "Gönderiler", icon: Grid3X3 },
  { id: "audio", label: "Sesler", icon: Mic },
  { id: "books", label: "Kitaplar", icon: BookOpen },
  { id: "reviews", label: "Yorumlar", icon: Star },
];

export default function MobileProfileTabs() {
  const [activeTab, setActiveTab] = useState("posts");

  return (
    <div className="md:hidden mt-4">
      {/* Tab Bar */}
      <div className="flex" style={{ borderBottom: "1px solid var(--color-border)" }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex flex-col items-center gap-1 py-3 relative transition-all"
            >
              <Icon
                className={`w-5 h-5 transition-colors ${isActive ? "text-[var(--color-accent)]" : ""}`}
                style={!isActive ? { color: "var(--color-text-muted)" } : {}}
              />
              <span
                className={`text-[10px] font-medium ${isActive ? "text-[var(--color-accent)]" : ""}`}
                style={!isActive ? { color: "var(--color-text-muted)" } : {}}
              >
                {tab.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="profile-tab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 gradient-bg"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
