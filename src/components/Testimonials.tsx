import React from "react";
import { Star, Quote } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface TestimonialsProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
}

export default function Testimonials({ t, lang }: TestimonialsProps) {
  const reviews = [
    {
      name: t.test1Name,
      role: t.test1Role,
      text: t.test1Text,
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      name: t.test2Name,
      role: t.test2Role,
      text: t.test2Text,
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      name: t.test3Name,
      role: t.test3Role,
      text: t.test3Text,
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.testTitle}
          </h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-wood-600 leading-relaxed font-medium">
            {t.testSubtitle}
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-[#fdfaf7] border border-wood-100 rounded-3xl p-8 relative shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-300"
            >
              {/* Giant decorative Quote background icon */}
              <div className="absolute top-6 end-6 text-wood-200/50 pointer-events-none">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              {/* Stars rating */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 text-gold-500 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-wood-700 leading-relaxed font-medium italic mb-6">
                "{rev.text}"
              </p>

              {/* User Bio Footer */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-wood-100/60">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm bg-wood-100">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm sm:text-base text-wood-950">
                    {rev.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-wood-500 font-medium">
                    {rev.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
