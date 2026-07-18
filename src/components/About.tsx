import React from "react";
import { Award, Layers, Truck, Lightbulb, MapPin, CheckCircle } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface AboutProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
}

export default function About({ t, lang }: AboutProps) {
  const workshopImgUrl = "/src/assets/images/about_workshop_1784338917866.jpg";

  const stats = [
    { value: "450+", label: t.statsProjects, color: "text-wood-700" },
    { value: "4.9/5", label: t.statsRating, color: "text-gold-600" },
    { value: "20+", label: t.statsCities, color: "text-wood-800" },
    { value: "15+", label: t.statsExperience, color: "text-wood-900" },
  ];

  const features = [
    {
      icon: <Award className="w-6 h-6 text-gold-600" />,
      title: t.aboutFeat1Title,
      desc: t.aboutFeat1Desc,
    },
    {
      icon: <Layers className="w-6 h-6 text-gold-600" />,
      title: t.aboutFeat2Title,
      desc: t.aboutFeat2Desc,
    },
    {
      icon: <Truck className="w-6 h-6 text-gold-600" />,
      title: t.aboutFeat3Title,
      desc: t.aboutFeat3Desc,
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-gold-600" />,
      title: t.aboutFeat4Title,
      desc: t.aboutFeat4Desc,
    },
  ];

  const materials = [
    lang === "ar" ? "الخشب الصلب (البلوط، الجوز، السويد)" : "Bois massif (Chêne, Noyer, Frêne, Rouge)",
    lang === "ar" ? "خشب كونتر بلاكي المقاوم للماء" : "Contreplaqué marine hautement résistant",
    lang === "ar" ? "ألواح MDF المعالجة والملونة" : "Panneaux MDF hydrofuges de précision",
    lang === "ar" ? "أخشاب الميلامين المضادة للخدش" : "Panneaux mélaminés aux designs modernes",
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 bg-gold-50 text-gold-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Kénitra, Maroc</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950 mb-4">
            {t.aboutTitle}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-gold-600 uppercase tracking-widest">
            {t.aboutSubtitle}
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Workshop Image Frame (5 columns) */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gold-100 rounded-3xl -z-10 pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-wood-100 rounded-3xl -z-10 pointer-events-none" />
            
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
              <img
                src={workshopImgUrl}
                alt="STROLIK Artisan sanding wood panel"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Quick overlay card */}
            <div className="absolute bottom-6 right-6 bg-wood-900 text-white p-5 rounded-2xl shadow-lg max-w-xs border border-wood-850">
              <p className="text-xs text-gold-400 font-bold tracking-widest uppercase mb-1">
                {lang === "ar" ? "الهوية المحلية" : "Atelier Local"}
              </p>
              <p className="text-xs text-wood-200 leading-relaxed font-medium">
                {lang === "ar"
                  ? "كل قطعة ننتجها تحمل فخر الصناعة اليدوية واللمسة الإبداعية المغربية من ورشتنا بالقنيطرة."
                  : "Chaque pièce est façonnée avec amour dans notre propre atelier à Kénitra, garantissant un contrôle qualité irréprochable."}
              </p>
            </div>
          </div>

          {/* About Text Descriptions (7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-wood-800 leading-relaxed font-medium">
              {t.aboutText1}
            </p>
            
            <p className="text-sm sm:text-base text-wood-600 leading-relaxed">
              {t.aboutText2}
            </p>

            {/* Structured Wood Materials Tags */}
            <div className="space-y-3 pt-2">
              <h4 className="font-sans font-bold text-sm text-wood-950 uppercase tracking-wider">
                {lang === "ar" ? "المواد المفضلة في ورشتنا:" : "Matériaux certifiés de l'atelier :"}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {materials.map((mat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-wood-50 px-3.5 py-2.5 rounded-xl border border-wood-100/50"
                  >
                    <CheckCircle className="w-4.5 h-4.5 text-gold-500 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-wood-900">{mat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Statistical Counters Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-12 px-6 sm:px-10 bg-[#fdfaf7] rounded-3xl border border-wood-100 shadow-sm mb-20">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1 p-2">
              <p className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${stat.color}`}>
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-bold text-wood-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Core Value/Features Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white hover:bg-[#fdfaf7] p-6 rounded-2xl border border-wood-100 shadow-xs hover:shadow-md transition-all duration-300 space-y-3 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-wood-100 text-wood-800 rounded-xl flex items-center justify-center transition-colors group-hover:bg-gold-100 group-hover:text-gold-900">
                {feat.icon}
              </div>
              <h3 className="font-sans font-bold text-lg text-wood-900">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm text-wood-600 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
