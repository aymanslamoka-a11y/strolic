import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import CustomCalculator from "./components/CustomCalculator";
import Works from "./components/Works";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import { translations } from "./translations";
import { MessageSquare, FileText } from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<"ar" | "fr">("ar");
  const [selectedCategory, setSelectedCategory] = useState<string>("mirror");

  const t = translations[lang];

  // Smooth scroll handler targeting component ID selectors
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // When clicking "Simulate Price" on a product card,
  // we scroll to the calculator section and pass down the category ID
  const handleSelectProductCategory = (categoryKey: string) => {
    setSelectedCategory(categoryKey);
    handleScrollToSection("calculator");
  };

  const handleOpenCalculator = () => {
    handleScrollToSection("calculator");
  };

  return (
    <div
      id="root_app"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#fdfaf7] text-wood-950 font-sans antialiased selection:bg-gold-200 selection:text-wood-900 transition-all duration-300"
    >
      {/* Sticky Premium Navigation Header */}
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        onOpenCalculator={handleOpenCalculator}
        onScrollToSection={handleScrollToSection}
      />

      {/* Floating Quick WhatsApp Action Button */}
      <a
        href="https://wa.me/212661556677"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 end-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl hover:shadow-emerald-200 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
        title={lang === "ar" ? "راسلنا على الواتساب" : "Contactez-nous sur WhatsApp"}
      >
        <MessageSquare className="w-6 h-6 fill-current animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-500 ease-out font-bold text-xs uppercase tracking-wider whitespace-nowrap">
          {lang === "ar" ? "محادثة مباشرة" : "Chat WhatsApp"}
        </span>
      </a>

      {/* Hero Section with custom generated background banner */}
      <Hero t={t} lang={lang} onScrollToSection={handleScrollToSection} />

      {/* About Section displaying Kenitra artisans, values and stats counters */}
      <About t={t} lang={lang} />

      {/* Products and Services Cards Grid */}
      <Products
        t={t}
        lang={lang}
        onSelectCategory={handleSelectProductCategory}
      />

      {/* Why Choose STROLIK Grid Section centered on circular workspace image */}
      <WhyChooseUs t={t} lang={lang} />

      {/* Filterable Works Portfolio Grid featuring Before/After image comparisons */}
      <Works t={t} lang={lang} />

      {/* Dynamic, interactive Woodcraft Price Estimation Calculator */}
      <CustomCalculator
        t={t}
        lang={lang}
        selectedCategory={selectedCategory}
      />

      {/* Testimonials and Customer Ratings Section */}
      <Testimonials t={t} lang={lang} />

      {/* Dark Premium Wood CTA Banner */}
      <section className="py-20 bg-wood-950 text-white relative overflow-hidden border-t-2 border-b-2 border-gold-600">
        <div className="absolute inset-0 bg-gradient-to-r from-wood-900 to-wood-950 opacity-90" />
        {/* Soft visual glow circles */}
        <div className="absolute top-1/2 start-[-10%] w-[300px] h-[300px] bg-gold-600 rounded-full blur-3xl opacity-15 pointer-events-none" />
        <div className="absolute bottom-1/2 end-[-10%] w-[300px] h-[300px] bg-wood-700 rounded-full blur-3xl opacity-15 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white">
            {t.ctaBannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-wood-300 leading-relaxed max-w-2xl mx-auto">
            {t.ctaBannerDesc}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleOpenCalculator}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-wood-950 font-extrabold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer text-sm"
            >
              <FileText className="w-5 h-5" />
              <span>{t.ctaRequestQuote}</span>
            </button>

            <a
              href="tel:+212661556677"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-8 py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <span>{t.ctaContactUs}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Optional Editorial Woodcraft Advice Blog Section */}
      <Blog t={t} lang={lang} />

      {/* Footer Section holding address details and SARL credentials */}
      <Footer t={t} lang={lang} onScrollToSection={handleScrollToSection} />
    </div>
  );
}
