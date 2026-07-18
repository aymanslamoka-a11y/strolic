import React, { useState, useEffect } from "react";
import { Menu, X, Globe, Phone, FileText } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface HeaderProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
  setLang: (lang: "ar" | "fr") => void;
  onOpenCalculator: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Header({
  t,
  lang,
  setLang,
  onOpenCalculator,
  onScrollToSection,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: t.navHome },
    { id: "about", label: t.navWorks }, // About section displays accomplishments / workshops
    { id: "products", label: t.navProducts },
    { id: "works", label: t.navWorks },
    { id: "calculator", label: t.navCustom },
    { id: "contact", label: t.navContact },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  const toggleLanguage = () => {
    setLang(lang === "ar" ? "fr" : "ar");
  };

  return (
    <header
      id="app_header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-wood-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavClick("hero")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-wood-700 text-gold-400 flex items-center justify-center rounded-xl shadow-md group-hover:bg-wood-800 transition-all duration-300 transform group-hover:rotate-6">
                <span className="font-bold text-xl tracking-wider font-sans">S</span>
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-sans font-extrabold text-2xl tracking-widest text-wood-900 group-hover:text-wood-700 transition-colors">
                  STROLIK
                </span>
                <span className="text-[9px] font-medium text-wood-500 uppercase tracking-widest">
                  Kénitra • Woodcraft
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="text-sm font-medium text-wood-800 hover:text-wood-600 cursor-pointer relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-wood-800 hover:bg-wood-100 transition-colors cursor-pointer"
              title={lang === "ar" ? "Switch to French" : "التحويل للعربية"}
            >
              <Globe className="w-4 h-4 text-wood-600" />
              <span>{lang === "ar" ? "Français" : "العربية"}</span>
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenCalculator}
              className="bg-gold-500 hover:bg-gold-600 text-wood-950 font-bold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5 cursor-pointer text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>{t.ctaRequestQuote}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Quick Lang Switch for Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-wood-800 bg-wood-50 hover:bg-wood-100 transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-wood-800 hover:bg-wood-100 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-[65px] bg-white/95 backdrop-blur-md z-40 transition-all duration-300 transform ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        } border-t border-wood-100`}
      >
        <div className="p-6 space-y-6 flex flex-col h-[calc(100vh-65px)] justify-between">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-right font-medium text-lg text-wood-900 py-2 border-b border-wood-50 hover:text-wood-600 transition-colors flex justify-between items-center"
                >
                  <span>{item.label}</span>
                  <span className="text-gold-500">→</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-4 pt-6 border-t border-wood-100">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenCalculator();
              }}
              className="w-full bg-gold-500 text-wood-950 font-bold py-3.5 rounded-xl shadow-md hover:bg-gold-600 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5" />
              <span>{t.ctaRequestQuote}</span>
            </button>

            <a
              href="tel:+212600000000"
              className="w-full border border-wood-300 text-wood-900 font-semibold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-wood-600" />
              <span>{t.ctaContactUs}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
