import React from "react";
import { Clock, ShieldCheck, UserCheck, HeartHandshake } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface WhyChooseUsProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
}

export default function WhyChooseUs({ t, lang }: WhyChooseUsProps) {
  const centralImg = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80";

  const benefitsLeft = [
    {
      icon: <Clock className="w-6 h-6 text-gold-600" />,
      title: t.whyFeat1Title,
      desc: t.whyFeat1Desc,
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-600" />,
      title: t.whyFeat2Title,
      desc: t.whyFeat2Desc,
    },
  ];

  const benefitsRight = [
    {
      icon: <UserCheck className="w-6 h-6 text-gold-600" />,
      title: t.whyFeat3Title,
      desc: t.whyFeat3Desc,
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-gold-600" />,
      title: t.whyFeat4Title,
      desc: t.whyFeat4Desc,
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-wood-50/30 border-t border-b border-wood-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.whyTitle}
          </h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-wood-600 leading-relaxed font-medium">
            {t.whySubtitle}
          </p>
        </div>

        {/* 2-Columns + Circular central Image Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (4 columns) */}
          <div className="lg:col-span-4 space-y-10 order-2 lg:order-1">
            {benefitsLeft.map((ben, idx) => (
              <div
                key={idx}
                className="flex gap-4 items-start text-center lg:text-start lg:flex-row flex-col items-center group"
              >
                <div className="w-12 h-12 bg-white text-wood-800 rounded-2xl flex items-center justify-center shadow-xs border border-wood-100 group-hover:bg-gold-500 group-hover:text-wood-950 transition-colors duration-300 flex-shrink-0">
                  {ben.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-sans font-extrabold text-lg text-wood-950">
                    {ben.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-wood-600 leading-relaxed font-medium">
                    {ben.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Central Circular Image (4 columns) */}
          <div className="lg:col-span-4 flex justify-center items-center order-1 lg:order-2">
            <div className="relative">
              {/* Wooden decorative gears/frame circles around the image */}
              <div className="absolute -inset-6 border-2 border-dashed border-gold-300 rounded-full animate-spin-slow pointer-events-none opacity-40" />
              <div className="absolute -inset-3 border-2 border-wood-200 rounded-full pointer-events-none opacity-60" />
              
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-8 border-white shadow-2xl relative bg-wood-100">
                <img
                  src={centralImg}
                  alt="STROLIK premium craftsmanship selection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-750"
                />
                
                {/* Center subtle overlay badge */}
                <div className="absolute inset-0 bg-wood-950/20 mix-blend-multiply rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-wood-900/95 text-gold-400 font-sans font-black text-xs px-4 py-2 rounded-full tracking-widest uppercase border border-gold-500 shadow-lg">
                  STROLIK
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 columns) */}
          <div className="lg:col-span-4 space-y-10 order-3">
            {benefitsRight.map((ben, idx) => (
              <div
                key={idx}
                className="flex gap-4 items-start text-center lg:text-start lg:flex-row flex-col items-center group"
              >
                <div className="w-12 h-12 bg-white text-wood-800 rounded-2xl flex items-center justify-center shadow-xs border border-wood-100 group-hover:bg-gold-500 group-hover:text-wood-950 transition-colors duration-300 flex-shrink-0">
                  {ben.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-sans font-extrabold text-lg text-wood-950">
                    {ben.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-wood-600 leading-relaxed font-medium">
                    {ben.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
