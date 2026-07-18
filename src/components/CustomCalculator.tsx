import React, { useState, useEffect } from "react";
import { Calculator, Check, FileText, X, ArrowRight, MessageSquare, Send } from "lucide-react";
import { TranslationDictionary } from "../translations";

interface CustomCalculatorProps {
  t: TranslationDictionary;
  lang: "ar" | "fr";
  selectedCategory: string;
}

interface CustomRequest {
  id: string;
  type: string;
  wood: string;
  width: number;
  height: number;
  finish: string;
  price: number;
  name: string;
  phone: string;
  notes: string;
  date: string;
}

export default function CustomCalculator({
  t,
  lang,
  selectedCategory,
}: CustomCalculatorProps) {
  // Types of items
  const productTypes = [
    { id: "mirror", label: t.typeMirror, basePrice: 450, icon: "🪞" },
    { id: "console", label: t.typeConsole, basePrice: 950, icon: "🪵" },
    { id: "shelf", label: t.typeShelf, basePrice: 180, icon: "📐" },
    { id: "cladding", label: t.typeCladding, basePrice: 400, icon: "🧱" },
    { id: "tray", label: t.typeTray, basePrice: 140, icon: "📥" },
    { id: "custom", label: t.typeCustom, basePrice: 600, icon: "🔨" },
  ];

  // Types of Wood Materials
  const woodTypes = [
    { id: "solid", label: t.woodSolid, multiplier: 2.2, color: "bg-amber-900", desc: lang === "ar" ? "بلوط أو جوز طبيعي فاخر، صلابة مطلقة ومظهر خلاب." : "Chêne ou Noyer d'exception, robustesse maximale et veines de caractère." },
    { id: "plywood", label: t.woodPlywood, multiplier: 1.5, color: "bg-amber-700", desc: lang === "ar" ? "رقائق خشبية متقاطعة تقاوم الرطوبة والانحناء." : "Contreplaqué multiplis idéal pour pièces humides et fortes charges." },
    { id: "mdf", label: t.woodMDF, multiplier: 1.25, color: "bg-yellow-800", desc: lang === "ar" ? "ألياف خشبية مضغوطة ملساء جداً، مثالية للصباغة المطفية." : "MDF hydrofuge de haute densité, surface lisse propice au laquage soigné." },
    { id: "melamine", label: t.woodMelamine, multiplier: 1.0, color: "bg-orange-600", desc: lang === "ar" ? "مسطح عصري مكسو بطبقة مقاومة للخدش وسهلة التنظيف." : "Mélaminé contemporain aux décors variés, résistant aux agressions du quotidien." },
  ];

  // Types of Finish
  const finishTypes = [
    { id: "natural", label: t.finishNatural, addedPrice: 150 },
    { id: "painted", label: t.finishPainted, addedPrice: 250 },
    { id: "laminate", label: t.finishLaminate, addedPrice: 80 },
  ];

  // Form State
  const [activeType, setActiveType] = useState("mirror");
  const [activeWood, setActiveWood] = useState("solid");
  const [width, setWidth] = useState(80);
  const [height, setHeight] = useState(100);
  const [activeFinish, setActiveFinish] = useState("natural");
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientNotes, setClientNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const [myRequests, setMyRequests] = useState<CustomRequest[]>([]);

  // Respond to category select from outside
  useEffect(() => {
    if (selectedCategory && productTypes.some((p) => p.id === selectedCategory)) {
      setActiveType(selectedCategory);
      // Automatically adjust nice default size based on category
      if (selectedCategory === "console") {
        setWidth(120);
        setHeight(85);
      } else if (selectedCategory === "shelf") {
        setWidth(100);
        setHeight(25);
      } else if (selectedCategory === "cladding") {
        setWidth(200);
        setHeight(250);
      } else {
        setWidth(80);
        setHeight(100);
      }
    }
  }, [selectedCategory]);

  // Load request history from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("strolik_custom_requests");
    if (stored) {
      try {
        setMyRequests(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Live Price Calculation Logic
  const getCalculatedPrice = (): number => {
    const prod = productTypes.find((p) => p.id === activeType) || productTypes[0];
    const wood = woodTypes.find((w) => w.id === activeWood) || woodTypes[0];
    const finish = finishTypes.find((f) => f.id === activeFinish) || finishTypes[0];

    const base = prod.basePrice;
    const mult = wood.multiplier;
    const areaM2 = (width * height) / 10000;

    let dimensionPrice = 0;
    if (activeType === "cladding") {
      dimensionPrice = areaM2 * 850 * mult;
    } else if (activeType === "console") {
      // consoles have legs and higher construction complexity
      dimensionPrice = (areaM2 + 0.4) * 1150 * mult;
    } else if (activeType === "mirror") {
      dimensionPrice = areaM2 * 950 * mult;
    } else if (activeType === "shelf") {
      dimensionPrice = areaM2 * 550 * mult;
    } else if (activeType === "tray") {
      dimensionPrice = areaM2 * 650 * mult;
    } else {
      dimensionPrice = areaM2 * 1050 * mult;
    }

    const total = base + dimensionPrice + finish.addedPrice;
    // Round to nearest 50 DH for an aesthetic pricing look
    return Math.max(150, Math.round(total / 50) * 50);
  };

  const estimatedPrice = getCalculatedPrice();

  // Handle Quotation Submission
  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    const prodLabel = productTypes.find((p) => p.id === activeType)?.label || activeType;
    const woodLabel = woodTypes.find((w) => w.id === activeWood)?.label || activeWood;
    const finishLabel = finishTypes.find((f) => f.id === activeFinish)?.label || activeFinish;

    // Create custom request record
    const newRequest: CustomRequest = {
      id: "REQ-" + Math.floor(1000 + Math.random() * 9000),
      type: prodLabel,
      wood: woodLabel,
      width,
      height,
      finish: finishLabel,
      price: estimatedPrice,
      name: clientName,
      phone: clientPhone,
      notes: clientNotes,
      date: new Date().toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR"),
    };

    // Save locally
    const updated = [newRequest, ...myRequests];
    setMyRequests(updated);
    localStorage.setItem("strolik_custom_requests", JSON.stringify(updated));

    // Construct WhatsApp pre-filled message text
    // Handcrafted premium message
    const formattedMessage = lang === "ar"
      ? `*طلب تفصيل قطة ديكور مخصصة - ورشة STROLIK*\n\n` +
        `• *الاسم الكامل:* ${clientName}\n` +
        `• *رقم الهاتف:* ${clientPhone}\n` +
        `• *النوع المطلوبة:* ${prodLabel}\n` +
        `• *نوع الخشب:* ${woodLabel}\n` +
        `• *المقاسات:* ${width} سم (عرض) × ${height} سم (ارتفاع)\n` +
        `• *اللمسة النهائية:* ${finishLabel}\n` +
        `• *السعر المبدئي المقدر:* ${estimatedPrice} درهم مغربي\n` +
        (clientNotes ? `• *ملاحظات إضافية:* ${clientNotes}\n` : "") +
        `\n_أرسل هذه الرسالة لمناقشة الطلب وتأكيد موعد التصنيع بالقنيطرة._`
      : `*Demande de fabrication sur mesure - Atelier STROLIK*\n\n` +
        `• *Nom complet :* ${clientName}\n` +
        `• *Téléphone :* ${clientPhone}\n` +
        `• *Type de pièce :* ${prodLabel}\n` +
        `• *Essence de bois :* ${woodLabel}\n` +
        `• *Dimensions :* ${width} cm (L) x ${height} cm (H)\n` +
        `• *Finition :* ${finishLabel}\n` +
        `• *Tarif estimatif :* ${estimatedPrice} DH\n` +
        (clientNotes ? `• *Notes complémentaires :* ${clientNotes}\n` : "") +
        `\n_Veuillez envoyer ce message pour finaliser l'étude et planifier la fabrication à Kénitra._`;

    // WhatsApp API URL encoding
    const encodedText = encodeURIComponent(formattedMessage);
    // Real-world Kenitra artisan mockup phone number (using a mockup standard with WhatsApp link structure)
    const whatsappUrl = `https://wa.me/212661556677?text=${encodedText}`;

    setWhatsappLink(whatsappUrl);
    setIsSubmitted(true);
  };

  const handleOpenModal = () => {
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setClientName("");
    setClientPhone("");
    setClientNotes("");
  };

  return (
    <section id="calculator" className="py-24 bg-white relative overflow-hidden">
      {/* Background soft grids */}
      <div className="absolute top-1/4 start-[-10%] w-[350px] h-[350px] bg-wood-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 end-[-10%] w-[400px] h-[400px] bg-gold-100/50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-wood-100 text-wood-800 rounded-lg text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-gold-600" />
            <span>{lang === "ar" ? "أداة تفاعلية" : "Configurateur 3D-médium"}</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-wood-950">
            {t.calcTitle}
          </h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="text-sm sm:text-base font-semibold text-gold-600 uppercase tracking-wider">
            {t.calcSubtitle}
          </p>
          <p className="text-xs sm:text-sm text-wood-600 max-w-2xl mx-auto">
            {t.calcDesc}
          </p>
        </div>

        {/* Calculator Main Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Configuration Form (7 columns) */}
          <div className="lg:col-span-7 bg-[#fdfaf7] border border-wood-100 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xs flex flex-col justify-between">
            
            {/* Step 1: Product Category Grid Tiles */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-wood-900 uppercase tracking-wider">
                1. {t.calcLabelType}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {productTypes.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setActiveType(prod.id)}
                    className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                      activeType === prod.id
                        ? "bg-wood-800 border-wood-800 text-gold-400 shadow-md transform -translate-y-0.5"
                        : "bg-white border-wood-200 text-wood-800 hover:border-wood-400"
                    }`}
                  >
                    <span className="text-2xl">{prod.icon}</span>
                    <span className="text-xs sm:text-sm font-bold">{prod.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Wood Material Selection with dynamic description info banner */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-wood-900 uppercase tracking-wider">
                2. {t.calcLabelWood}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {woodTypes.map((wood) => (
                  <button
                    key={wood.id}
                    onClick={() => setActiveWood(wood.id)}
                    className={`p-4 rounded-2xl border text-start flex gap-3 items-center transition-all duration-300 cursor-pointer ${
                      activeWood === wood.id
                        ? "bg-white border-gold-500 shadow-sm ring-2 ring-gold-200"
                        : "bg-white border-wood-100 hover:border-wood-300"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${wood.color} flex items-center justify-center text-white`}>
                      {activeWood === wood.id && <Check className="w-4.5 h-4.5 text-gold-400" />}
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-wood-900">{wood.label}</p>
                      <p className="text-[10px] text-wood-500 line-clamp-1">{wood.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              {/* Material helper note */}
              <div className="bg-white p-3.5 rounded-xl border border-wood-100 text-xs text-wood-600 leading-relaxed font-medium">
                {woodTypes.find((w) => w.id === activeWood)?.desc}
              </div>
            </div>

            {/* Step 3: Dimension Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-wood-900">
                  <span>{t.calcLabelWidth}</span>
                  <span className="font-mono bg-wood-100 text-wood-800 px-2 py-0.5 rounded text-xs">
                    {width} سم
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full h-2 bg-wood-200 rounded-lg appearance-none cursor-pointer accent-wood-700"
                />
                <div className="flex justify-between text-[10px] text-wood-500 font-mono">
                  <span>20 سم</span>
                  <span>150 سم</span>
                  <span>300 سم</span>
                </div>
              </div>

              {/* Height Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-wood-900">
                  <span>{t.calcLabelHeight}</span>
                  <span className="font-mono bg-wood-100 text-wood-800 px-2 py-0.5 rounded text-xs">
                    {height} سم
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-2 bg-wood-200 rounded-lg appearance-none cursor-pointer accent-wood-700"
                />
                <div className="flex justify-between text-[10px] text-wood-500 font-mono">
                  <span>20 سم</span>
                  <span>150 سم</span>
                  <span>300 سم</span>
                </div>
              </div>
            </div>

            {/* Step 4: Finish/Painting Types */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-wood-900 uppercase tracking-wider">
                3. {t.calcLabelFinish}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {finishTypes.map((finish) => (
                  <button
                    key={finish.id}
                    onClick={() => setActiveFinish(finish.id)}
                    className={`py-3 px-2 rounded-xl border text-center transition-all duration-300 cursor-pointer text-xs sm:text-sm font-semibold ${
                      activeFinish === finish.id
                        ? "bg-wood-200 border-wood-400 text-wood-950 shadow-xs"
                        : "bg-white border-wood-100 hover:border-wood-300 text-wood-700"
                    }`}
                  >
                    {finish.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Pricing Card & Order CTA (5 columns) */}
          <div className="lg:col-span-5 bg-wood-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
            {/* Visual accent circles in background */}
            <div className="absolute top-[-30%] right-[-30%] w-64 h-64 bg-gold-600 rounded-full blur-3xl opacity-20 pointer-events-none" />
            <div className="absolute bottom-[-30%] left-[-30%] w-64 h-64 bg-wood-700 rounded-full blur-3xl opacity-20 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2 pb-4 border-b border-wood-800">
                <div className="p-2.5 bg-wood-800 text-gold-400 rounded-xl">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-gold-400 uppercase tracking-widest leading-tight">
                    {lang === "ar" ? "تفاصيل القطعة" : "Détails Devis"}
                  </h3>
                  <p className="text-[10px] text-wood-300 uppercase tracking-wider">
                    STROLIK KENITRA CRAFT
                  </p>
                </div>
              </div>

              {/* Dynamic Summary Checklist */}
              <ul className="space-y-3.5 pt-2">
                <li className="flex justify-between text-sm">
                  <span className="text-wood-300 font-medium">{t.calcLabelType}:</span>
                  <span className="font-bold text-white">
                    {productTypes.find((p) => p.id === activeType)?.label}
                  </span>
                </li>
                <li className="flex justify-between text-sm">
                  <span className="text-wood-300 font-medium">{t.calcLabelWood}:</span>
                  <span className="font-bold text-white text-end max-w-[200px] leading-tight">
                    {woodTypes.find((w) => w.id === activeWood)?.label}
                  </span>
                </li>
                <li className="flex justify-between text-sm">
                  <span className="text-wood-300 font-medium">الأبعاد:</span>
                  <span className="font-bold text-white font-mono">
                    {width} سم × {height} سم
                  </span>
                </li>
                <li className="flex justify-between text-sm">
                  <span className="text-wood-300 font-medium">{t.calcLabelFinish}:</span>
                  <span className="font-bold text-white">
                    {finishTypes.find((f) => f.id === activeFinish)?.label}
                  </span>
                </li>
                <li className="flex justify-between text-sm pt-4 border-t border-wood-800">
                  <span className="text-wood-300 font-medium">{lang === "ar" ? "المنشأ والورشة:" : "Atelier & Livraison :"}</span>
                  <span className="font-bold text-gold-400">القنيطرة / القنيطرة الكبرى 📍</span>
                </li>
              </ul>
            </div>

            {/* Price tag display */}
            <div className="pt-8 pb-4 relative z-10 space-y-6">
              <div className="text-center p-5 bg-wood-850/70 backdrop-blur-md rounded-2xl border border-wood-800">
                <p className="text-xs text-wood-300 font-bold uppercase tracking-widest mb-1.5">
                  {t.calcEstimatedPrice}
                </p>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-gold-400">
                    {estimatedPrice.toLocaleString()}
                  </span>
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    {t.calcPriceUnit}
                  </span>
                </div>
                <p className="text-[10px] text-wood-400 mt-2 italic leading-normal">
                  {lang === "ar"
                    ? "* السعر نهائي شامل للمواد والصنعة. يستثنى التوصيل خارج القنيطرة."
                    : "* Prix indicatif pour les matériaux et la main d'œuvre. Hors frais de livraison hors Kénitra."}
                </p>
              </div>

              {/* Action CTA Trigger Button */}
              <button
                onClick={handleOpenModal}
                className="w-full bg-gold-500 hover:bg-gold-600 text-wood-950 font-extrabold py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 text-sm"
              >
                <Send className="w-4 h-4" />
                <span>{t.calcBookCTA}</span>
              </button>
            </div>

          </div>

        </div>

        {/* Local Request History Display (Visible only if requests exist) */}
        {myRequests.length > 0 && (
          <div className="mt-16 bg-wood-50 border border-wood-100 rounded-3xl p-6 space-y-4">
            <h4 className="font-sans font-bold text-base text-wood-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-wood-700" />
              <span>{lang === "ar" ? "سجل طلباتي المحفوظة" : "Mes Demandes de Devis Sauvés"}</span>
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-wood-200 text-wood-500 font-semibold text-start">
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "رقم الطلب" : "ID"}</th>
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "النوع" : "Type"}</th>
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "المادة" : "Matériau"}</th>
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "الأبعاد" : "Dimensions"}</th>
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "التاريخ" : "Date"}</th>
                    <th className="py-2.5 px-3 text-start">{lang === "ar" ? "السعر" : "Tarif"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wood-100 font-medium">
                  {myRequests.map((req) => (
                    <tr key={req.id} className="text-wood-800 hover:bg-white/50">
                      <td className="py-2.5 px-3 font-mono text-wood-600 font-bold">{req.id}</td>
                      <td className="py-2.5 px-3">{req.type}</td>
                      <td className="py-2.5 px-3">{req.wood}</td>
                      <td className="py-2.5 px-3 font-mono">{req.width}x{req.height} سم</td>
                      <td className="py-2.5 px-3 text-wood-500">{req.date}</td>
                      <td className="py-2.5 px-3 font-bold text-wood-900">{req.price} DH</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Booking Form Overlay Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-wood-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="bg-white rounded-3xl shadow-2xl border border-wood-100 w-full max-w-xl overflow-hidden relative transform transition-all"
          >
            {/* Modal Header */}
            <div className="bg-[#fdfaf7] px-6 py-5 border-b border-wood-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gold-100 rounded-lg flex items-center justify-center text-gold-700">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-base text-wood-950">
                    {t.modalTitle}
                  </h3>
                  <p className="text-[10px] text-wood-500 font-medium">
                    {t.calcEstimatedPrice}: {estimatedPrice} {t.calcPriceUnit}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                className="text-wood-400 hover:text-wood-700 p-1.5 rounded-lg hover:bg-wood-50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body & Form */}
            <div className="p-6">
              {!isSubmitted ? (
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <p className="text-xs text-wood-600 leading-relaxed font-medium">
                    {t.modalDesc}
                  </p>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-wood-800 uppercase tracking-wider">
                      {t.formName} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === "ar" ? "مثال: صلاح الدين التافي" : "Ex: Salaheddine Attafi"}
                      className="w-full bg-wood-50 border border-wood-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-300 rounded-xl px-4 py-3 text-sm text-wood-900 outline-none transition-all"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-wood-800 uppercase tracking-wider">
                      {t.formPhone} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder={lang === "ar" ? "مثال: 0661234567" : "Ex: 0661234567"}
                      className="w-full bg-wood-50 border border-wood-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-300 rounded-xl px-4 py-3 text-sm text-wood-900 outline-none transition-all text-start"
                    />
                  </div>

                  {/* Custom notes field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-wood-800 uppercase tracking-wider">
                      {t.formNotes}
                    </label>
                    <textarea
                      rows={3}
                      value={clientNotes}
                      onChange={(e) => setClientNotes(e.target.value)}
                      placeholder={lang === "ar" ? "أضف هنا أي معلومات عن التصميم، الشكل، الألوان..." : "Saisissez les détails de design, finitions ou couleur souhaités..."}
                      className="w-full bg-wood-50 border border-wood-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-300 rounded-xl px-4 py-3 text-sm text-wood-900 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-wood-900 hover:bg-wood-800 text-white font-extrabold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-6"
                  >
                    <Send className="w-4.5 h-4.5 text-gold-400" />
                    <span>{t.formSubmit}</span>
                  </button>
                </form>
              ) : (
                /* Success view with direct WhatsApp redirection button */
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-sans font-extrabold text-lg text-wood-950">
                      {lang === "ar" ? "رائع! تم إعداد طلبك بنجاح" : "Super ! Votre projet est prêt"}
                    </h4>
                    <p className="text-xs sm:text-sm text-wood-600 leading-relaxed font-medium px-4">
                      {t.formSuccessMsg}
                    </p>
                  </div>

                  {/* Big WhatsApp CTA redirect */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 text-sm"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>{lang === "ar" ? "متابعة الطلب على الواتساب" : "Envoyer les détails sur WhatsApp"}</span>
                  </a>

                  <div>
                    <button
                      onClick={handleCloseModal}
                      className="text-xs font-semibold text-wood-500 hover:text-wood-800 underline cursor-pointer"
                    >
                      {lang === "ar" ? "إغلاق النافذة والرجوع للموقع" : "Fermer et revenir au site"}
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
