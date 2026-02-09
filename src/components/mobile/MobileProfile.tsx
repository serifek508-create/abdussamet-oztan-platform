"use client";

import { motion } from "framer-motion";
import { Mic, MessageCircle, Share2, UserPlus, ExternalLink, CheckCircle } from "lucide-react";
import { mobileProfileData, statsData } from "@/data/site-data";
import MobileStories from "./MobileStories";
import MobileActionButtons from "./MobileActionButtons";
import MobileFeed from "./MobileFeed";
import MobileProfileTabs from "./MobileProfileTabs";

export default function MobileProfile() {
  return (
    <div className="md:hidden mobile-app-container" style={{ background: "var(--color-surface)" }}>
      {/* Cover Photo */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-surface)]" />
        {/* Decorative elements */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="text-xs text-white/80 font-medium px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
            🎙️ Voice Artist
          </span>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 -mt-16 relative z-10">
        {/* Avatar */}
        <div className="flex items-end gap-4">
          <div className="story-ring">
            <div className="story-ring-inner">
              <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center overflow-hidden">
                <Mic className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
          {/* Quick stats */}
          <div className="flex gap-6 pb-2">
            {Object.entries(mobileProfileData.stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-lg font-black" style={{ color: "var(--color-text-primary)" }}>
                  {value}
                </div>
                <div className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                  {key === "projects" ? "Proje" : key === "clients" ? "Müşteri" : key === "experience" ? "Deneyim" : "Dil"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Name & Bio */}
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black" style={{ color: "var(--color-text-primary)" }}>
              {mobileProfileData.name}
            </h1>
            <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-500" />
          </div>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            {mobileProfileData.username}
          </p>
          <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            {mobileProfileData.bio}
          </p>
        </div>

        {/* Action Buttons */}
        <MobileActionButtons />
      </div>

      {/* Stories / Highlights */}
      <MobileStories />

      {/* Profile Tabs */}
      <MobileProfileTabs />

      {/* Feed */}
      <MobileFeed />

      {/* Tab bar spacer */}
      <div className="tab-bar-spacer" />
    </div>
  );
}
