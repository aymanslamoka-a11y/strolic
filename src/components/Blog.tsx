import React from "react";
import { Calendar, ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface BlogProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
}

export default function Blog({ t, lang }: BlogProps) {
  const posts = [
    {
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      title: t.blogPost1Title,
      desc: t.blogPost1Desc,
      date: "12/07/2026",
      tag: lang === "ar" ? "أسرار الخشب" : "Matériaux",
    },
    {
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      title: t.blogPost2Title,
      desc: t.blogPost2Desc,
      date: "04/07/2026",
      tag: lang === "ar" ? "تنسيق ومرايا" : "Design d'Entrée",
    },
    {
      img: "/src/assets/images/cladding_lighting_1784338933457.jpg",
      title: t.blogPost3Title,
      desc: t.blogPost3Desc,
      date: "28/06/2026",
      tag: lang === "ar" ? "اتجاهات الديكور" : "Tendances",
    },
  ];

  return (
    <section id="blog" className="py-24 bg-wood-50/40 border-t border-b border-wood-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-50 text-gold-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? "نصائح وإلهام" : "Inspirations & Conseils"}</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.blogTitle}
          </h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-wood-600 leading-relaxed font-medium">
            {t.blogSubtitle}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-wood-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-wood-50">
                <img
                  src={post.img}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 start-4 bg-wood-900/95 text-gold-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  {post.tag}
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-wood-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>
                  
                  <h3 className="font-sans font-extrabold text-lg text-wood-950 group-hover:text-wood-700 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-wood-600 leading-relaxed font-medium line-clamp-3">
                    {post.desc}
                  </p>
                </div>

                {/* Footer Read button */}
                <div className="pt-5 mt-5 border-t border-wood-50">
                  <button
                    className="flex items-center gap-1.5 text-xs font-bold text-wood-800 hover:text-gold-600 transition-colors cursor-pointer"
                  >
                    <span>{t.blogReadMore}</span>
                    {lang === "ar" ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
