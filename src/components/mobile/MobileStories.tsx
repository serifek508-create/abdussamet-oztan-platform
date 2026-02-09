"use client";

import { motion } from "framer-motion";
import { mobileProfileData } from "@/data/site-data";

export default function MobileStories() {
  return (
    <div className="md:hidden mt-4 px-4">
      <div className="flex gap-4 overflow-x-auto pb-4 swipe-container" style={{ scrollbarWidth: "none" }}>
        {mobileProfileData.highlights.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col items-center gap-1.5 shrink-0 swipe-item cursor-pointer"
          >
            <div className="story-ring">
              <div className="story-ring-inner">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}
                >
                  <span className="text-2xl">{item.emoji}</span>
                </div>
              </div>
            </div>
            <span className="text-[10px] font-medium" style={{ color: "var(--color-text-secondary)" }}>
              {item.title}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
