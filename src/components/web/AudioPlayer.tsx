"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, Download } from "lucide-react";

interface AudioPlayerProps {
  title: string;
  src: string;
  compact?: boolean;
}

export default function AudioPlayer({ title, src, compact = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    audio.currentTime = percentage * audio.duration;
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--color-surface-secondary)" }}>
        <audio ref={audioRef} src={src} preload="none" />
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center shrink-0 shadow-md"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" />
          ) : (
            <Play className="w-4 h-4 text-white ml-0.5" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate" style={{ color: "var(--color-text-primary)" }}>
            {title}
          </p>
          <div
            className="h-1 rounded-full mt-1 cursor-pointer"
            style={{ background: "var(--color-border)" }}
            onClick={handleProgressClick}
          >
            <div
              className="h-full rounded-full gradient-bg transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <span className="text-[10px] shrink-0" style={{ color: "var(--color-text-muted)" }}>
          {formatTime(currentTime)}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="neu-card p-5 hover:shadow-xl transition-all duration-300"
    >
      <audio ref={audioRef} src={src} preload="none" />
      <div className="flex items-center gap-4">
        {/* Play Button */}
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shrink-0 shadow-lg hover:scale-110 transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>

        {/* Info & Progress */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold truncate pr-4" style={{ color: "var(--color-text-primary)" }}>
              {title}
            </h4>
            <span className="text-xs shrink-0" style={{ color: "var(--color-text-muted)" }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="h-2 rounded-full cursor-pointer group"
            style={{ background: "var(--color-surface-tertiary)" }}
            onClick={handleProgressClick}
          >
            <div
              className="h-full rounded-full gradient-bg transition-all relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Waveform animation */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 mt-2 h-4">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="w-0.5 bg-gradient-to-t from-[var(--color-accent)] to-[var(--color-gold)] rounded-full waveform-bar"
                  style={{
                    animationDelay: `${i * 0.05}s`,
                    height: "4px",
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Download */}
        <a
          href={src}
          download
          className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[var(--color-surface-tertiary)] transition-colors shrink-0"
          style={{ color: "var(--color-text-muted)" }}
        >
          <Download className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
