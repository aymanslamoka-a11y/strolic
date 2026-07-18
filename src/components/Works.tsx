import React, { useState, useRef, useEffect } from "react";
import { Sparkles, ArrowRight, RefreshCw, Layers } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface WorksProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
}

interface Project {
  id: string;
  category: "mirrors" | "consoles" | "shelves" | "cladding";
  titleAr: string;
  titleFr: string;
  descAr: string;
  descFr: string;
  beforeImg: string;
  afterImg: string;
  materialAr: string;
  materialFr: string;
}

export default function Works({ t, lang }: WorksProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const isDragging = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filters = [
    { id: "all", label: t.filterAll },
    { id: "mirrors", label: t.filterMirrors },
    { id: "consoles", label: t.filterConsoles },
    { id: "shelves", label: t.filterShelves },
    { id: "cladding", label: t.filterCladding },
  ];

  const projects: Project[] = [
    {
      id: "proj1",
      category: "consoles",
      titleAr: "طاولة كونسول بمرآة ملكية منسقة",
      titleFr: "Ensemble Console & Miroir Royal",
      descAr: "تم تصميمه بأبعاد دقيقة لمدخل منزل فاخر بالقنيطرة مع طلاء ذهبي متين.",
      descFr: "Création millimétrée pour une entrée de prestige à Kénitra avec des finitions vernis mat durables.",
      beforeImg: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80", // Raw workshop wood
      afterImg: "/src/assets/images/hero_woodcraft_1784338901891.jpg", // Generated beautiful console
      materialAr: "خشب صلب ممتاز ومرايا مستوردة",
      materialFr: "Chêne massif de Bourgogne & Miroiterie belge",
    },
    {
      id: "proj2",
      category: "cladding",
      titleAr: "كسوة جدارية خشبية ثلاثية الأبعاد مع LED",
      titleFr: "Habillage Mural 3D & Corniches LED",
      descAr: "تغطية كاملة لجدار الصالون بتراسين خشبية عمودية متناسقة وإضاءة خلفية دافئة.",
      descFr: "Habillage de salon complet avec lattes verticales et rétroéclairage d'ambiance intégré.",
      beforeImg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80", // Raw framing
      afterImg: "/src/assets/images/cladding_lighting_1784338933457.jpg", // Generated beautiful cladding
      materialAr: "خشب MDF مقاوم للرطوبة وتلبيس ميلامين",
      materialFr: "MDF Hydrofuge plaqué Chêne naturel",
    },
    {
      id: "proj3",
      category: "shelves",
      titleAr: "رفوف عائمة قوية من خشب البلوط",
      titleFr: "Étagères Flottantes en Chêne Rustique",
      descAr: "رفوف صلبة مع دعامات فولاذية مخفية تتحمل الأوزان مع طلاء ورنيش طبيعي مقاوم للماء.",
      descFr: "Étagères épurées à fixations invisibles de haute charge, vernis transparent imperméable.",
      beforeImg: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80", // Artisan cutting wood block
      afterImg: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80", // Finished shelves
      materialAr: "خشب بلوط صلب طبيعي 100%",
      materialFr: "Chêne massif naturel huilé",
    },
    {
      id: "proj4",
      category: "mirrors",
      titleAr: "مرآة دائرية ذات تصميم عضوي دافئ",
      titleFr: "Miroir Circulaire Silhouette Organique",
      descAr: "تصميم عصري مبتكر يحول جدران الصالون أو مدخل البيت إلى لوحة فنية.",
      descFr: "Silhouette sculptée main idéale pour réchauffer et illuminer une chambre ou un séjour.",
      beforeImg: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80", // Raw wood sheets
      afterImg: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80", // Sleek interior mirror
      materialAr: "خشب رقائقي (كونتر بلاكي) ملبس بالقشرة",
      materialFr: "Contreplaqué de hêtre et placage noyer",
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter((p) => p.category === activeFilter);

  // Before/After comparison drag event listeners
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    isDragging.current = true;
  };

  // Automated demonstration wiggle
  useEffect(() => {
    const timer = setTimeout(() => {
      // Small wiggle effect to show it's interactive on initial mount
      setSliderPosition(45);
      setTimeout(() => setSliderPosition(55), 300);
      setTimeout(() => setSliderPosition(50), 600);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.worksTitle}
          </h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-wood-600 leading-relaxed font-medium">
            {t.worksSubtitle}
          </p>
        </div>

        {/* Featured Interactive Before/After Slide Show */}
        <div className="mb-20 bg-[#fdfaf7] rounded-3xl p-6 sm:p-8 border border-wood-100 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Interactive Slider Frame (7 columns) */}
            <div className="lg:col-span-7 space-y-3">
              <div
                ref={containerRef}
                onMouseMove={(e) => {
                  if (isDragging.current) handleMove(e.clientX);
                }}
                onTouchMove={(e) => {
                  if (isDragging.current && e.touches.length > 0) handleMove(e.touches[0].clientX);
                }}
                className="relative overflow-hidden rounded-2xl select-none aspect-[4/3] shadow-lg border-2 border-white bg-wood-100 cursor-ew-resize"
              >
                {/* AFTER image (Full view) */}
                <img
                  src={projects[0].afterImg}
                  alt="STROLIK Finished custom project"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                
                {/* Dynamic label after */}
                <div className="absolute bottom-4 end-4 bg-emerald-600/90 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10 shadow-sm uppercase tracking-wider">
                  {t.stateAfter} ✨
                </div>

                {/* BEFORE image (Width cropped based on slider position) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={projects[0].beforeImg}
                    alt="STROLIK wood fabrication raw wood"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    style={{ width: containerRef.current?.getBoundingClientRect().width }}
                  />
                  
                  {/* Dynamic label before */}
                  <div className="absolute bottom-4 start-4 bg-wood-900/90 backdrop-blur-xs text-gold-400 text-[11px] font-bold px-3 py-1.5 rounded-full z-10 shadow-sm uppercase tracking-wider whitespace-nowrap">
                    ⚙️ {t.stateBefore}
                  </div>
                </div>

                {/* Vertical Divider bar */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Circle drag handle knob */}
                  <div
                    onMouseDown={handleStartDrag}
                    onTouchStart={handleStartDrag}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-gold-500 text-wood-950 border-2 border-white rounded-full flex items-center justify-center shadow-lg cursor-ew-resize transform active:scale-95 hover:bg-gold-600 transition-colors z-30"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin-slow text-wood-900" />
                  </div>
                </div>
              </div>
              
              {/* Slider instruction guide */}
              <div className="flex justify-between items-center px-2 text-[10px] text-wood-500 font-bold uppercase tracking-wider">
                <span>← {lang === "ar" ? "اسحب لمشاهدة التحضير" : "Glisser vers la gauche"}</span>
                <span className="text-gold-600">{lang === "ar" ? "اسحب المؤشر لليمين واليسار للتفاعل" : "Interagir avec le séparateur"}</span>
                <span>{lang === "ar" ? "اسحب لمشاهدة النتيجة" : "Glisser vers la droite"} →</span>
              </div>
            </div>

            {/* Slider Project Explanatory Notes (5 columns) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1 bg-gold-100 text-gold-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-gold-700" />
                <span>{lang === "ar" ? "حالة واقعية قبل وبعد" : "Cas Pratique : Avant / Après"}</span>
              </div>

              <h3 className="font-sans font-extrabold text-2xl text-wood-950 leading-tight">
                {lang === "ar" ? projects[0].titleAr : projects[0].titleFr}
              </h3>

              <p className="text-xs sm:text-sm text-wood-600 leading-relaxed font-medium">
                {lang === "ar" ? projects[0].descAr : projects[0].descFr}
              </p>

              <div className="p-4 bg-white rounded-2xl border border-wood-100 space-y-2">
                <p className="text-[10px] font-bold text-gold-600 uppercase tracking-widest leading-none">
                  {lang === "ar" ? "المواد والمصنع المستخدمة:" : "Spécifications de fabrication :"}
                </p>
                <p className="text-xs sm:text-sm font-bold text-wood-900">
                  {lang === "ar" ? projects[0].materialAr : projects[0].materialFr}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-wood-600">
                <Layers className="w-4.5 h-4.5 text-wood-500" />
                <span>
                  {lang === "ar" ? "الصنع بالكامل بآلات ومعدات ورشة القنيطرة" : "Production 100% interne par nos ébénistes"}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Category Navigation Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {filters.map((filt) => (
            <button
              key={filt.id}
              onClick={() => setActiveFilter(filt.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeFilter === filt.id
                  ? "bg-wood-800 text-gold-400 shadow-md transform -translate-y-0.5"
                  : "bg-wood-50 hover:bg-wood-100 text-wood-800"
              }`}
            >
              {filt.label}
            </button>
          ))}
        </div>

        {/* Filtered Portfolio Grid with clean cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-wood-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full group"
            >
              {/* Product Photo frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-wood-50">
                <img
                  src={proj.afterImg}
                  alt={lang === "ar" ? proj.titleAr : proj.titleFr}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category label indicator */}
                <div className="absolute top-4 start-4 bg-white/95 backdrop-blur-xs text-wood-800 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase shadow-sm">
                  {proj.category}
                </div>
              </div>

              {/* Text Description body */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-lg text-wood-950 group-hover:text-wood-700 transition-colors">
                    {lang === "ar" ? proj.titleAr : proj.titleFr}
                  </h4>
                  <p className="text-xs text-wood-600 leading-relaxed font-medium">
                    {lang === "ar" ? proj.descAr : proj.descFr}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-wood-50 flex items-center justify-between text-[11px] font-bold text-wood-500">
                  <span>{lang === "ar" ? proj.materialAr : proj.materialFr}</span>
                  <span className="text-gold-600 font-mono">100% Solid</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
