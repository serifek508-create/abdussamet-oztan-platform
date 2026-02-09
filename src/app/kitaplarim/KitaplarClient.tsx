"use client";

import { motion } from "framer-motion";
import { BookOpen, ExternalLink, ShoppingCart } from "lucide-react";

const books = [
  {
    title: "Kendimi Boşlukta Hissediyorum",
    year: 2020,
    description: "Hayatın karmaşasında kendini arayan bir ruhun hikâyesi. İç dünyamızda yaşadığımız boşluk hissini ve bu histen çıkış yollarını ele alan düşündürücü bir eser.",
    cover: "https://abdussametoztan.com/wp-content/uploads/2020/07/kendimiboslukta_yeni-1024x576.jpg",
    link: "https://abdussametoztan.com/kendimi-boslukta-hissediyorum/",
    tags: ["Kişisel Gelişim", "Düşünce", "Hayat"],
  },
];

export default function KitaplarClient() {
  return (
    <>
      {/* Web */}
      <div className="hidden md:block pt-28 pb-20" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "rgba(233, 69, 96, 0.1)", color: "var(--color-accent)" }}
            >
              Kitaplarım
            </span>
            <h1 className="text-5xl font-black mb-6" style={{ color: "var(--color-text-primary)" }}>
              Yayınlanmış <span className="gradient-text">Kitaplarım</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Bu sayfada, yayınlanmış basılı kitaplarımdan örnekler ve satın alabileceğiniz linkleri bulacaksınız.
            </p>
          </motion.div>

          {books.map((book, i) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="neu-card p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            >
              <div className="aspect-video rounded-xl overflow-hidden" style={{ background: "var(--color-surface-tertiary)" }}>
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="text-sm font-bold gradient-text">{book.year}</span>
                <h2 className="text-2xl font-black mt-2 mb-4" style={{ color: "var(--color-text-primary)" }}>
                  {book.title}
                </h2>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--color-text-secondary)" }}>
                  {book.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {book.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: "var(--color-surface-tertiary)", color: "var(--color-text-secondary)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={book.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Satın Al
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden pt-16 pb-24 px-4" style={{ background: "var(--color-surface)" }}>
        <h1 className="text-xl font-black text-center mb-6" style={{ color: "var(--color-text-primary)" }}>
          📚 Kitaplarım
        </h1>
        {books.map((book) => (
          <div key={book.title} className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--color-border)" }}>
            <img src={book.cover} alt={book.title} className="w-full h-48 object-cover" loading="lazy" />
            <div className="p-4">
              <span className="text-xs font-bold gradient-text">{book.year}</span>
              <h2 className="text-base font-bold mt-1" style={{ color: "var(--color-text-primary)" }}>{book.title}</h2>
              <p className="text-xs mt-2 mb-3 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{book.description}</p>
              <a
                href={book.link}
                className="block text-center gradient-bg text-white py-2.5 rounded-xl text-sm font-semibold shadow-md"
              >
                Satın Al
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
