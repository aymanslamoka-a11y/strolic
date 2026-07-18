import React from "react";
import { Sparkles, ArrowRight, ArrowLeft, FileText, CheckCircle } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface HeroProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
  onScrollToSection: (id: string) => void;
}

export default function Hero({ t, lang, onScrollToSection }: HeroProps) {
  // We can locate the generated image path
  const heroImgUrl = "/src/assets/images/hero_woodcraft_1784338901891.jpg";

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-wood-50 via-white to-wood-100/40"
    >
      {/* Abstract warm background elements */}
      <div className="absolute top-20 right-[-10%] w-[400px] h-[400px] rounded-full bg-gold-100/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-[-10%] w-[350px] h-[350px] rounded-full bg-wood-200/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Panel (6 columns) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-start">
            {/* Badge */}
            <div className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-wood-100 border border-wood-200 text-wood-800 text-xs font-semibold uppercase tracking-wider shadow-sm animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                <span>{t.badgeKenitra}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-wood-950 leading-tight">
              {t.heroTitle}
            </h1>

            {/* Sub-headline */}
            <h2 className="font-sans font-semibold text-lg sm:text-xl text-wood-700 max-w-2xl">
              {t.heroSubtitle}
            </h2>

            {/* Long description */}
            <p className="text-sm sm:text-base text-wood-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.heroDescription}
            </p>

            {/* Quick checkmarks for high-trust value propositions */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 pt-2 text-start">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-wood-800">100% خشب ممتاز</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-wood-800">تفصيل مليميتري دقيق</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-wood-800">توصيل آمن للمنزل</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-wood-800">خدمة ما بعد البيع</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onScrollToSection("calculator")}
                className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-wood-950 font-extrabold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <FileText className="w-5 h-5" />
                <span>{t.ctaRequestQuote}</span>
              </button>

              <button
                onClick={() => onScrollToSection("works")}
                className="w-full sm:w-auto bg-white hover:bg-wood-50 text-wood-900 border-2 border-wood-200 font-bold px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.ctaViewWorks}</span>
                {lang === "ar" ? (
                  <ArrowLeft className="w-4 h-4 text-wood-600" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-wood-600" />
                )}
              </button>
            </div>
          </div>

          {/* Hero Image Block (5 columns) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Visual accent background frames to represent layered wood panels */}
            <div className="absolute -inset-4 bg-wood-200 rounded-3xl transform rotate-3 scale-95 opacity-40 blur-sm pointer-events-none" />
            <div className="absolute -inset-2 bg-gold-100 rounded-3xl transform -rotate-2 scale-100 opacity-60 blur-xs pointer-events-none" />
            
            <div className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white bg-wood-100 aspect-[4/3] sm:aspect-[4/3]">
              <img
                src={heroImgUrl}
                alt="STROLIK Console Table & Framed Mirror"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-750"
              />
              
              {/* Overlay glassmorphism floating tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-gold-700 tracking-wider uppercase">
                    {lang === "ar" ? "منتج مميز" : "Produit Signature"}
                  </p>
                  <p className="font-sans font-extrabold text-sm sm:text-base text-wood-950">
                    {lang === "ar" ? "طاولة كونسول بمرآة ملكية" : "Console Royale & Miroir Organique"}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-wood-800 text-gold-400 font-mono text-xs font-bold rounded-lg">
                    100% Solid Wood
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
