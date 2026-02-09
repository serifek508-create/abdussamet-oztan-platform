import Link from "next/link";
import { Mic, Facebook, Instagram, Twitter, Youtube, Linkedin, Heart, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, navigation, services } from "@/data/site-data";

export default function Footer() {
  return (
    <footer
      className="hidden md:block relative overflow-hidden"
      style={{ background: "var(--color-primary)", color: "var(--color-surface)" }}
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-bg" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{siteConfig.name}</h3>
                <p className="text-sm opacity-60">{siteConfig.role}</p>
              </div>
            </Link>
            <p className="text-sm opacity-70 mb-6 leading-relaxed">
              2013&apos;ten beri profesyonel Türkçe, İngilizce ve Arapça seslendirme
              hizmetleri. %100 gerçek insan sesi, yapay zeka kullanmıyorum.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: siteConfig.social.facebook },
                { icon: Instagram, href: siteConfig.social.instagram },
                { icon: Twitter, href: siteConfig.social.twitter },
                { icon: Youtube, href: siteConfig.social.youtube },
                { icon: Linkedin, href: siteConfig.social.linkedin },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 hover:opacity-100 opacity-60"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Sayfalar</h4>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Hizmetler</h4>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/hizmetler#${service.id}`}
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">İletişim</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 opacity-60" />
                <span className="text-sm opacity-70">{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 opacity-60" />
                <span className="text-sm opacity-70">info@abdussametoztan.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 opacity-60" />
                <span className="text-sm opacity-70">Kütahya, Türkiye</span>
              </li>
            </ul>
            <Link
              href="/iletisim"
              className="inline-block mt-6 gradient-bg text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              İletişime Geç
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.
          </p>
          <p className="text-sm opacity-50 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by Abdussamet Öztan
          </p>
        </div>
      </div>
    </footer>
  );
}
