"use client";

import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Play,
  Mic,
  CheckCircle,
} from "lucide-react";
import { services, testimonials, audioSamples } from "@/data/site-data";
import AudioPlayer from "@/components/web/AudioPlayer";

const feedPosts = [
  {
    id: 1,
    type: "service",
    title: "🎙️ Profesyonel Seslendirme Hizmetleri",
    text: "Reklam, tanıtım filmi, sesli kitap, dublaj ve daha fazlası... 2013'ten beri profesyonel seslendirme hizmetleri sunuyorum. Kendi metninizle ücretsiz demo kaydı için DM atabilirsiniz! 💬",
    likes: 342,
    comments: 28,
    time: "2 saat",
    tags: ["#seslendirme", "#voiceover", "#türkçe", "#dublaj"],
  },
  {
    id: 2,
    type: "audio",
    title: "🎬 Yeni Showreel Yayında!",
    text: "2023 yılı showreel kaydımı dinleyebilir ve projeleriniz için referans alabilirsiniz. Her tür seslendirme için örnek çalışmalarım mevcut.",
    audioTitle: "MRC Seslendirme Showreel",
    audioSrc: "https://abdussametoztan.com/wp-content/uploads/2023/08/2023-TR-showreel_abdussamet.mp3",
    likes: 567,
    comments: 45,
    time: "5 saat",
    tags: ["#showreel", "#demo", "#seslendirme"],
  },
  {
    id: 3,
    type: "testimonial",
    title: "⭐ Müşteri Yorumu",
    text: `"Harika bir ses! Kendisiyle çalışmak mükemmel. Emekleri için çok teşekkür ediyorum." — Caner Altuntaş, Firma Sahibi`,
    likes: 234,
    comments: 12,
    time: "1 gün",
    tags: ["#müşterimemnuniyeti", "#referans"],
  },
  {
    id: 4,
    type: "info",
    title: "🤖 Yapay Zeka Kullanmıyorum!",
    text: "Hiçbir yapay zeka seslendirme platformunun ses verisi olarak yer almıyorum ve kayıtlarımda hiçbir zaman yapay zeka kullanmıyorum. Çünkü adı üstünde; \"yapay\"! 😉 Gerçek insan sesi, gerçek duygular.",
    likes: 890,
    comments: 67,
    time: "3 gün",
    tags: ["#gerçekinsan", "#yapayzekakullanmıyorum", "#seslendirme"],
  },
  {
    id: 5,
    type: "audio",
    title: "📺 TV Reklam Seslendirmesi",
    text: "Armağan Oyuncak için seslendirdiğim Terrasect TV reklamı. TV reklamları için profesyonel seslendirme hizmetleri sunuyorum.",
    audioTitle: "Terrasect TV Reklamı (Armağan Oyuncak)",
    audioSrc: "https://abdussametoztan.com/wp-content/uploads/2021/03/2021_terrasect_armaganoyuncakTV.mp3",
    likes: 445,
    comments: 33,
    time: "1 hafta",
    tags: ["#reklam", "#TV", "#seslendirme"],
  },
];

export default function MobileFeed() {
  return (
    <div className="md:hidden px-4 py-4 space-y-4">
      {feedPosts.map((post, i) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}
        >
          {/* Post Header */}
          <div className="flex items-center justify-between p-4 pb-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center">
                <Mic className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                    Abdussamet Öztan
                  </span>
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                </div>
                <span className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                  {post.time} önce
                </span>
              </div>
            </div>
            <button style={{ color: "var(--color-text-muted)" }}>
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Post Content */}
          <div className="px-4 pb-3">
            <h3 className="text-sm font-bold mb-1.5" style={{ color: "var(--color-text-primary)" }}>
              {post.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              {post.text}
            </p>

            {/* Audio player if audio post */}
            {post.type === "audio" && post.audioSrc && (
              <div className="mt-3">
                <AudioPlayer title={post.audioTitle!} src={post.audioSrc} compact />
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mt-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium"
                  style={{ color: "var(--color-accent)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Post Actions */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderTop: "1px solid var(--color-border-light)" }}
          >
            <div className="flex items-center gap-5">
              <button className="flex items-center gap-1.5 group">
                <Heart className="w-5 h-5 group-hover:text-red-500 transition-colors" style={{ color: "var(--color-text-muted)" }} />
                <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                  {post.likes}
                </span>
              </button>
              <button className="flex items-center gap-1.5 group">
                <MessageCircle className="w-5 h-5 group-hover:text-blue-500 transition-colors" style={{ color: "var(--color-text-muted)" }} />
                <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                  {post.comments}
                </span>
              </button>
              <button className="group">
                <Share2 className="w-5 h-5 group-hover:text-green-500 transition-colors" style={{ color: "var(--color-text-muted)" }} />
              </button>
            </div>
            <button className="group">
              <Bookmark className="w-5 h-5 group-hover:text-yellow-500 transition-colors" style={{ color: "var(--color-text-muted)" }} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
