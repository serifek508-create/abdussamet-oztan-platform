"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Mic, Menu } from "lucide-react";
import { motion } from "framer-motion";

const tabs = [
  { name: "Ana Sayfa", href: "/", icon: Home },
  { name: "Profil", href: "/hakkimda", icon: User },
  { name: "Sesler", href: "/seslendirme", icon: Mic },
  { name: "Menü", href: "/hizmetler", icon: Menu },
];

export default function MobileTabBar() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass" style={{ borderTop: "1px solid var(--color-border)" }}>
      <div className="flex items-center justify-around px-2" style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center py-2 px-4 relative"
            >
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full gradient-bg"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? "text-[var(--color-accent)]" : ""
                }`}
                style={!isActive ? { color: "var(--color-text-muted)" } : {}}
              />
              <span
                className={`text-[10px] mt-1 font-medium ${
                  isActive ? "text-[var(--color-accent)]" : ""
                }`}
                style={!isActive ? { color: "var(--color-text-muted)" } : {}}
              >
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
