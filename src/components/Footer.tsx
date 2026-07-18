import React from "react";
import { Instagram, Facebook, Phone, MapPin, Mail, Sparkles } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface FooterProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
  onScrollToSection: (id: string) => void;
}

export default function Footer({ t, lang, onScrollToSection }: FooterProps) {
  const quickLinks = [
    { id: "hero", label: t.navHome },
    { id: "about", label: lang === "ar" ? "حول الورشة" : "À propos" },
    { id: "products", label: t.navProducts },
    { id: "works", label: t.navWorks },
    { id: "calculator", label: t.navCustom },
  ];

  return (
    <footer className="bg-wood-950 text-white pt-20 pb-10 relative overflow-hidden border-t-4 border-gold-500">
      {/* Visual abstract overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#80411d_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-wood-900">
          
          {/* Logo & About Column (5 Columns) */}
          <div className="md:col-span-5 space-y-6">
            <button
              onClick={() => onScrollToSection("hero")}
              className="flex items-center gap-2 cursor-pointer group text-start"
            >
              <div className="w-10 h-10 bg-gold-500 text-wood-950 flex items-center justify-center rounded-xl shadow-md group-hover:bg-gold-600 transition-all duration-300 transform group-hover:rotate-6">
                <span className="font-bold text-xl tracking-wider font-sans">S</span>
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-sans font-extrabold text-2xl tracking-widest text-white">
                  STROLIK
                </span>
                <span className="text-[9px] font-semibold text-gold-400 uppercase tracking-widest">
                  Kénitra • Woodcraft
                </span>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-wood-300 leading-relaxed max-w-sm">
              {t.footerAbout}
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/strolik.wood"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-wood-900 hover:bg-gold-500 hover:text-wood-950 rounded-xl flex items-center justify-center transition-colors shadow-sm text-wood-200 cursor-pointer"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/strolik.wood"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-wood-900 hover:bg-gold-500 hover:text-wood-950 rounded-xl flex items-center justify-center transition-colors shadow-sm text-wood-200 cursor-pointer"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (3 Columns) */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="font-sans font-extrabold text-sm text-gold-400 uppercase tracking-widest relative pb-2 after:absolute after:bottom-0 after:start-0 after:w-8 after:h-0.5 after:bg-gold-500">
              {t.footerLinks}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onScrollToSection(link.id)}
                    className="text-xs sm:text-sm text-wood-300 hover:text-gold-400 cursor-pointer transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column (4 Columns) */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="font-sans font-extrabold text-sm text-gold-400 uppercase tracking-widest relative pb-2 after:absolute after:bottom-0 after:start-0 after:w-8 after:h-0.5 after:bg-gold-500">
              {t.footerContact}
            </h4>
            
            <ul className="space-y-4 text-xs sm:text-sm text-wood-300">
              {/* Address */}
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-xs">{t.footerAddress}</p>
                  <p className="text-xs text-wood-300 mt-1">{t.footerAddressVal}</p>
                </div>
              </li>

              {/* Phone / WhatsApp */}
              <li className="flex gap-3 items-start">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-xs">{t.footerPhone}</p>
                  <a
                    href="tel:+212661556677"
                    className="block text-xs text-wood-200 font-mono hover:text-gold-400 transition-colors mt-1"
                  >
                    +212 661-556677
                  </a>
                  <a
                    href="https://wa.me/212661556677"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[11px] text-emerald-400 hover:underline transition-colors mt-0.5"
                  >
                    {lang === "ar" ? "نقرة سريعة للمحادثة على الواتساب 💬" : "Discuter directement sur WhatsApp 💬"}
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex gap-3 items-start">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-xs">البريد الإلكتروني</p>
                  <a
                    href="mailto:contact@strolik.ma"
                    className="block text-xs text-wood-200 hover:text-gold-400 transition-colors mt-1"
                  >
                    contact@strolik.ma
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Base Copyright and Legal SARL */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-wood-400">
          <p className="font-medium">
            {t.footerLegal}
          </p>
          <div className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>{lang === "ar" ? "صنع بكل فخر وشغف بالقنيطرة" : "Conçu avec fierté et passion à Kénitra"}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
