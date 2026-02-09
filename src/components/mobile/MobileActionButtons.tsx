"use client";

import { MessageCircle, UserPlus, Share2, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function MobileActionButtons() {
  return (
    <div className="md:hidden flex gap-2 mt-4">
      <Link
        href="/iletisim"
        className="flex-1 gradient-bg text-white py-2.5 rounded-xl text-sm font-semibold text-center shadow-md flex items-center justify-center gap-2"
      >
        <MessageCircle className="w-4 h-4" />
        İletişime Geç
      </Link>
      <button
        className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-center flex items-center justify-center gap-2"
        style={{ border: "1.5px solid var(--color-border)", color: "var(--color-text-primary)" }}
      >
        <UserPlus className="w-4 h-4" />
        Takip Et
      </button>
      <button
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ border: "1.5px solid var(--color-border)", color: "var(--color-text-secondary)" }}
      >
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  );
}
