import React from "react";
import { ArrowRight, ArrowLeft, Heart } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface ProductsProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
  onSelectCategory: (categoryKey: string) => void;
}

export default function Products({ t, lang, onSelectCategory }: ProductsProps) {
  // Image paths
  const mirrorImg = "/src/assets/images/hero_woodcraft_1784338901891.jpg";
  const shelfImg = "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80";
  const claddingImg = "/src/assets/images/cladding_lighting_1784338933457.jpg";

  const categories = [
    {
      key: "mirror",
      img: mirrorImg,
      title: t.prodCat1Title,
      desc: t.prodCat1Desc,
      tag: lang === "ar" ? "أناقة جدارية" : "Art Mural",
    },
    {
      key: "shelf",
      img: shelfImg,
      title: t.prodCat2Title,
      desc: t.prodCat2Desc,
      tag: lang === "ar" ? "عملي وعصري" : "Fonctionnel",
    },
    {
      key: "cladding",
      img: claddingImg,
      title: t.prodCat3Title,
      desc: t.prodCat3Desc,
      tag: lang === "ar" ? "فخامة معاصرة" : "Habillage Premium",
    },
  ];

  return (
    <section id="products" className="py-24 bg-wood-50/40 relative border-t border-b border-wood-100">
      <div className="absolute inset-0 bg-[radial-gradient(#dbb394_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.productsTitle}
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-wood-600 leading-relaxed font-medium">
            {t.productsSubtitle}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-wood-100 flex flex-col h-full transition-all duration-300 group hover:-translate-y-1.5"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-wood-50">
                <img
                  src={cat.img}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating Tag */}
                <div className="absolute top-4 start-4 bg-wood-900/95 backdrop-blur-xs text-gold-400 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {cat.tag}
                </div>

                {/* Subtle heart icon representing customizable favorites */}
                <button
                  className="absolute top-4 end-4 bg-white/80 hover:bg-white text-wood-600 hover:text-red-500 transition-colors duration-300 p-2 rounded-full shadow-md cursor-pointer"
                  title={lang === "ar" ? "أضف للمفضلة" : "Favori"}
                >
                  <Heart className="w-4.5 h-4.5 fill-current" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="font-sans font-extrabold text-xl text-wood-950 group-hover:text-wood-700 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-wood-600 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                {/* CTA Action button in Card Footer */}
                <div className="pt-6 mt-6 border-t border-wood-50">
                  <button
                    onClick={() => onSelectCategory(cat.key)}
                    className="w-full bg-[#fdfaf7] hover:bg-gold-500 text-wood-900 hover:text-wood-950 font-bold py-3 px-5 rounded-2xl border border-wood-200 hover:border-gold-500 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                  >
                    <span>{lang === "ar" ? "احسب تكلفة طلبك" : "Simuler un tarif"}</span>
                    {lang === "ar" ? (
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
