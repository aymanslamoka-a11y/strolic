export interface TranslationDictionary {
  brandName: string;
  brandTagline: string;
  ctaRequestQuote: string;
  ctaViewWorks: string;
  ctaContactUs: string;
  badgeKenitra: string;
  
  // Navigation
  navHome: string;
  navWorks: string;
  navProducts: string;
  navCustom: string;
  navContact: string;
  
  // Hero
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  
  // About
  aboutTitle: string;
  aboutSubtitle: string;
  aboutText1: string;
  aboutText2: string;
  aboutFeat1Title: string;
  aboutFeat1Desc: string;
  aboutFeat2Title: string;
  aboutFeat2Desc: string;
  aboutFeat3Title: string;
  aboutFeat3Desc: string;
  aboutFeat4Title: string;
  aboutFeat4Desc: string;
  
  // Stats
  statsProjects: string;
  statsRating: string;
  statsCities: string;
  statsExperience: string;
  
  // Products
  productsTitle: string;
  productsSubtitle: string;
  
  prodCat1Title: string;
  prodCat1Desc: string;
  prodCat2Title: string;
  prodCat2Desc: string;
  prodCat3Title: string;
  prodCat3Desc: string;
  
  // Why Choose Us
  whyTitle: string;
  whySubtitle: string;
  whyFeat1Title: string;
  whyFeat1Desc: string;
  whyFeat2Title: string;
  whyFeat2Desc: string;
  whyFeat3Title: string;
  whyFeat3Desc: string;
  whyFeat4Title: string;
  whyFeat4Desc: string;
  
  // Custom Estimator
  calcTitle: string;
  calcSubtitle: string;
  calcDesc: string;
  calcLabelType: string;
  calcLabelWood: string;
  calcLabelWidth: string;
  calcLabelHeight: string;
  calcLabelFinish: string;
  calcEstimatedPrice: string;
  calcPriceUnit: string;
  calcBookCTA: string;
  
  // Products/Woods items
  typeMirror: string;
  typeShelf: string;
  typeConsole: string;
  typeCladding: string;
  typeTray: string;
  typeCustom: string;
  
  woodSolid: string;
  woodPlywood: string;
  woodMDF: string;
  woodMelamine: string;
  
  finishNatural: string;
  finishPainted: string;
  finishLaminate: string;
  
  // Custom Modal Form
  modalTitle: string;
  modalDesc: string;
  formName: string;
  formPhone: string;
  formNotes: string;
  formSubmit: string;
  formSuccessMsg: string;
  formRequired: string;
  
  // Works/Projects
  worksTitle: string;
  worksSubtitle: string;
  filterAll: string;
  filterMirrors: string;
  filterConsoles: string;
  filterShelves: string;
  filterCladding: string;
  stateBefore: string;
  stateAfter: string;
  
  // Testimonials
  testTitle: string;
  testSubtitle: string;
  test1Name: string;
  test1Role: string;
  test1Text: string;
  test2Name: string;
  test2Role: string;
  test2Text: string;
  test3Name: string;
  test3Role: string;
  test3Text: string;
  
  // Quick Project CTA
  ctaBannerTitle: string;
  ctaBannerDesc: string;
  
  // Blog
  blogTitle: string;
  blogSubtitle: string;
  blogPost1Title: string;
  blogPost1Desc: string;
  blogPost2Title: string;
  blogPost2Desc: string;
  blogPost3Title: string;
  blogPost3Desc: string;
  blogReadMore: string;
  
  // Footer
  footerAbout: string;
  footerLinks: string;
  footerContact: string;
  footerAddress: string;
  footerAddressVal: string;
  footerPhone: string;
  footerSocial: string;
  footerLegal: string;
}

export const translations: Record<"ar" | "fr", TranslationDictionary> = {
  ar: {
    brandName: "STROLIK",
    brandTagline: "ورشة نجارة فنية وديكورات خشبية مبتكرة",
    ctaRequestQuote: "اطلب عرض سعر",
    ctaViewWorks: "شاهد أعمالنا",
    ctaContactUs: "اتصل بنا",
    badgeKenitra: "مقرنا بالقنيطرة 📍",
    
    navHome: "الرئيسية",
    navWorks: "أعمالنا",
    navProducts: "منتجاتنا",
    navCustom: "طلبات خاصة",
    navContact: "اتصل بنا",
    
    heroTitle: "الخشب بكل أشكاله، في خدمة ديكور منزلك",
    heroSubtitle: "الخبرة الحرفية وإتقان التفاصيل بأجود أنواع الخشب",
    heroDescription: "تصاميم حصرية مصنوعة يدوياً تجمع بين دفء الخشب الطبيعي وعصرية التصميم. نلبي كافة متطلباتكم من المرايا الراقية، الرفوف الحائطية، طاولات الكونسول، الكسوة الجدارية، والقطع المصممة خصيصاً لتناسب ذوقكم ومساحتكم.",
    
    aboutTitle: "الصنعة اليدوية هي بصمتنا",
    aboutSubtitle: "عن ورشة STROLIK بالقنيطرة",
    aboutText1: "في ورشة STROLIK، نحول جذوع الأخشاب والألواح الصامتة إلى قطع فنية تنبض بالحياة والدفء في منزلك. نفتخر بدمج المهارة الحرفية المغربية التقليدية مع التقنيات العصرية لإنتاج قطع أثاث وديكور تدوم لأجيال.",
    aboutText2: "نحن نتقن التعامل مع جميع أنواع المواد: الخشب الصلب الفاخر (البلوط، الجوز، السويد)، الخشب الرقائقي عالي المقاومة (الكونتر بلاكي)، ألواح MDF الدقيقة للتصاميم المعقدة، والمسطحات الميلامينية المقاومة للخدش والرطوبة. كل مادة نختارها تلائم بدقة وظيفة القطعة وجماليتها.",
    
    aboutFeat1Title: "جودة متناهية",
    aboutFeat1Desc: "اختيار دقيق للأخشاب وتفاصيل تشطيب راقية تدوم طويلاً.",
    aboutFeat2Title: "تصميم حسب الطلب",
    aboutFeat2Desc: "نصنع القطع بالأبعاد، الألوان، والمواد التي تختارها أنت.",
    aboutFeat3Title: "توصيل سريع وآمن",
    aboutFeat3Desc: "نوصل طلبيتك بأمان إلى باب منزلك مع تغليف محمي.",
    aboutFeat4Title: "إبداع بلا حدود",
    aboutFeat4Desc: "تصاميم مبتكرة وعصرية تواكب أحدث صيحات الديكور العالمي.",
    
    statsProjects: "+450 مشروع منجز",
    statsRating: "4.9/5 تقييم العملاء",
    statsCities: "توصيل لـ 20+ مدينة",
    statsExperience: "+15 سنة خبرة",
    
    productsTitle: "منتجاتنا وخدماتنا الرئيسية",
    productsSubtitle: "نبدع في تشكيل الخشب لنمنح بيتك طابعاً فريداً ومميزاً",
    
    prodCat1Title: "الأطر والمرايا الفاخرة",
    prodCat1Desc: "مرايا دائرية، مستطيلة، وتصاميم عضوية (Organic) مؤطرة بأجود أنواع الخشب الطبيعي والـ MDF لتمنح غرفتك اتساعاً وإضاءة وأناقة لا تضاهى.",
    prodCat2Title: "الصواني والرفوف الحائطية",
    prodCat2Desc: "رفوف عائمة قوية وصواني تقديم خشبية تجمع بين العملية العالية والجمالية العصرية، مثالية لتنظيم وعرض تحفك المفضلة.",
    prodCat3Title: "الإضاءة الديكورية والكسوة الجدارية",
    prodCat3Desc: "تغطية الجدران بكسوات خشبية (MDF أو خشب صلب) مع إضاءة LED مدمجة تضفي دفئاً ساحراً وتأثيراً بصرياً ثلاثي الأبعاد على الصالونات وغرف النوم.",
    
    whyTitle: "لماذا يفضل العملاء ورشة STROLIK؟",
    whySubtitle: "معاييرنا الصارمة تجمع بين الشغف المهني والاحترافية التجارية لتجربة استثنائية",
    whyFeat1Title: "الالتزام التام بالآجال",
    whyFeat1Desc: "نحترم وقتك، ونسلم جميع المشاريع والطلبات في الوقت المتفق عليه دون تأخير.",
    whyFeat2Title: "تنوع المواد والخيارات",
    whyFeat2Desc: "من الخشب الصلب الطبيعي إلى MDF والميلامين، نوفر بدائل تلائم كل الميزانيات والأذواق.",
    whyFeat3Title: "طاقم حرفي متمرس",
    whyFeat3Desc: "نجارون وحرفيون من ذوي الخبرة الطويلة الشغوفين بدقة التفاصيل والتشطيب النهائي المتقن.",
    whyFeat4Title: "حلول مصممة خصيصاً",
    whyFeat4Desc: "نحول فكرتك أو رسمك التخطيطي إلى منتج حقيقي ملموس ومتناسق تماماً مع ديكور منزلك.",
    
    calcTitle: "احسب السعر التقديري لقطعتك الخاصة",
    calcSubtitle: "آلة حاسبة تفاعلية وشفافة لتقدير التكلفة بناءً على خياراتك المفضلة",
    calcDesc: "اختر نوع المنتج، المواد المقترحة، والأبعاد بالسنتمتر للحصول فوراً على تقدير أولي للسعر. يمكنك إرسال الطلب مباشرة للحصول على كشف حساب نهائي مجاني من حرفيينا.",
    calcLabelType: "نوع القطعة المطلوبة",
    calcLabelWood: "نوع الخشب المفضل",
    calcLabelWidth: "العرض (سم)",
    calcLabelHeight: "الارتفاع (سم)",
    calcLabelFinish: "نوع اللمسة النهائية / الصباغة",
    calcEstimatedPrice: "السعر التقديري المبدئي",
    calcPriceUnit: "درهم مغربي (DH)",
    calcBookCTA: "أرسل تفاصيل الطلب للحرفي",
    
    typeMirror: "مرآة ديكورية مخصصة",
    typeShelf: "رف حائطي عائم",
    typeConsole: "طاولة كونسول جانبية",
    typeCladding: "كسوة جدارية (بالمتر المربع)",
    typeTray: "صينية تقديم فاخرة",
    typeCustom: "قطعة أثاث مخصصة أخرى",
    
    woodSolid: "خشب صلب فاخر (Oak / Walnut / Meranti)",
    woodPlywood: "خشب رقائقي متين (Counter-plaqué)",
    woodMDF: "خشب مضغوط ناعم (MDF المقاوم للرطوبة)",
    woodMelamine: "ميلامين عصري مقاوم للخدش (Melamine)",
    
    finishNatural: "ورنيش شفاف طبيعي (تظهر عروق الخشب)",
    finishPainted: "صباغة كاملة (ألوان غير لامعة أو براقة)",
    finishLaminate: "تغطية مصفحة (مقاومة قصوى للاستعمال اليومي)",
    
    modalTitle: "أرسل طلبك المخصص للحرفي",
    modalDesc: "يرجى ملء معلوماتك البسيطة لتأكيد الأبعاد والمواد ومناقشة تفاصيل التوصيل بالقنيطرة أو باقي المدن.",
    formName: "الاسم الكامل",
    formPhone: "رقم الهاتف (WhatsApp مفضل)",
    formNotes: "ملاحظات إضافية أو تعديلات تود إضافتها للطلب (مثلاً: ألوان معينة، شكل الإطار...)",
    formSubmit: "إرسال الطلب وتأكيد عرض السعر",
    formSuccessMsg: "تم إرسال طلبك بنجاح! سيتواصل معك أحد حرفيي ورشة STROLIK على الواتساب قريباً لتأكيد التفاصيل.",
    formRequired: "هذا الحقل مطلوب",
    
    worksTitle: "معرض أعمالنا الحية وابتكاراتنا",
    worksSubtitle: "صور حقيقية لقطع تم صنعها بالكامل في ورشتنا بمدينة القنيطرة وتزيين منازل زبائننا بها",
    filterAll: "الكل",
    filterMirrors: "مرايا وأطر",
    filterConsoles: "طاولات وكونسول",
    filterShelves: "رفوف وصواني",
    filterCladding: "كسوات وإضاءة",
    stateBefore: "أثناء العمل / المواد الخام",
    stateAfter: "الشكل النهائي المكتمل",
    
    testTitle: "شهادات نعتز بها من زبنائنا",
    testSubtitle: "ثقة زبنائنا في القنيطرة وباقي ربوع المغرب هي أكبر دافع لنا للاستمرار في تقديم الأفضل",
    test1Name: "أمين الودغيري",
    test1Role: "زبون من الرباط - كونسول ومرآة صالون",
    test1Text: "تعاملت مع ورشة STROLIK لصنع طاولة كونسول لمدخل الشقة مع مرآة دائرية كبيرة. النتيجة فاخرة جداً، جودة الخشب والصبغة تفوق التوقعات والالتزام بالوقت كان ممتازاً.",
    test2Name: "سارة العمراني",
    test2Role: "مهندسة ديكور بالقنيطرة - مشاريع متعددة",
    test2Text: "بصفتي مهندسة ديكور داخلي، أتعامل مع STROLIK في المشاريع السكنية. تشطيباتهم للكسوات الجدارية الخشبية والإضاءة المخفية في غاية الاحترافية والدقة. أوصي بهم بشدة.",
    test3Name: "رشيد البوخاري",
    test3Role: "زبون من الدار البيضاء - رفوف وإضاءة جدارية",
    test3Text: "الرفوف العائمة التي طلبتها صلبة جداً وتتحمل الأوزان بفضل جودة الـ Counter-plaqué المستعمل، وتصميم صواني التقديم نال إعجاب كل ضيوفي. شكراً للحرفيين المبدعين.",
    
    ctaBannerTitle: "عندك مشروع أو فكرة ديكور بالخشب؟",
    ctaBannerDesc: "لا تتردد في استشارتنا! نحن هنا لمساعدتك في اختيار المواد، الأبعاد، والتصميم المناسب لميزانيتك وتطلعاتك. الاستشارة وعرض السعر مجانيان تماماً.",
    
    blogTitle: "مدونة STROLIK لنصائح الديكور",
    blogSubtitle: "مقالات وأفكار عملية لمساعدتك في اختيار وتنسيق الأثاث والديكور الخشبي في منزلك",
    blogPost1Title: "كيف تختار نوع الخشب المناسب لرفوف منزلك؟",
    blogPost1Desc: "تعرف على الفروقات الجوهرية بين الخشب الصلب، MDF، والكونتر بلاكي، وأيها الأنسب للرفوف التي تحمل أوزاناً ثقيلة في صالونك أو مكتبتك.",
    blogPost2Title: "أسرار تنسيق طاولة الكونسول مع المرآة في مدخل المنزل",
    blogPost2Desc: "نصائح من مهندسي الديكور لتجعل مدخل بيتك يعطي انطباعاً أولاً رائعاً باستخدام الإضاءة والمرايا الخشبية ذات الإطار العضوي الأنيق.",
    blogPost3Title: "لماذا تكتسح الكسوة الجدارية الخشبية صرعات الديكور الحديث؟",
    blogPost3Desc: "اكتشف كيف تحول كسوات الخشب الجدارية العادية إلى لوحات فنية فخمة مع إضاءة LED مدمجة، وتأثيراتها الإيجابية على عزل الصوت والحرارة.",
    blogReadMore: "اقرأ المقال كاملاً",
    
    footerAbout: "STROLIK ورشة مغربية أصيلة متخصصة في النجارة العصرية والديكورات الخشبية الراقية المصنوعة يدوياً وبأحدث الآلات في القنيطرة.",
    footerLinks: "روابط سريعة",
    footerContact: "معلومات الاتصال",
    footerAddress: "العنوان",
    footerAddressVal: "المنطقة الصناعية، بلوك د، القنيطرة، المغرب",
    footerPhone: "الهاتف / الواتساب",
    footerSocial: "تابعونا على وسائل التواصل",
    footerLegal: "جميع الحقوق محفوظة لورشة STROLIK © 2026. شركة ذات مسؤولية محدودة (SARL)."
  },
  fr: {
    brandName: "STROLIK",
    brandTagline: "Menuiserie d'art et créations en bois sur mesure",
    ctaRequestQuote: "Demander un devis",
    ctaViewWorks: "Découvrir nos réalisations",
    ctaContactUs: "Contactez-nous",
    badgeKenitra: "Atelier basé à Kénitra 📍",
    
    navHome: "Accueil",
    navWorks: "Réalisations",
    navProducts: "Produits",
    navCustom: "Sur Mesure",
    navContact: "Contact",
    
    heroTitle: "Le bois sous toutes ses formes, au service de votre déco",
    heroSubtitle: "Savoir-faire artisanal et maîtrise parfaite des détails sur tous types de bois",
    heroDescription: "Des créations exclusives entièrement faites à la main combinant la chaleur du bois naturel et l'élégance du design contemporain. Découvrez nos miroirs raffinés, étagères murales, consoles design, habillages muraux et pièces uniques adaptées à votre espace.",
    
    aboutTitle: "Le fait-main est notre signature",
    aboutSubtitle: "À propos de l'Atelier STROLIK de Kénitra",
    aboutText1: "À l'Atelier STROLIK, nous transformons les grumes et les panneaux bruts en pièces d'art qui insufflent vie et chaleur à votre intérieur. Nous sommes fiers de fusionner la finesse de l'artisanat marocain avec les technologies modernes pour concevoir des meubles et décors durables.",
    aboutText2: "Nous maîtrisons parfaitement le travail de tous les matériaux : Bois noble massif (Chêne, Noyer, Hêtre, Meranti), contreplaqué de haute résistance, MDF haute densité pour les découpes complexes, et panneaux mélaminés résistants aux rayures et à l'humidité. Chaque essence est choisie rigoureusement selon l'utilité esthétique et fonctionnelle du meuble.",
    
    aboutFeat1Title: "Qualité Absolue",
    aboutFeat1Desc: "Sélection rigoureuse des bois et finitions haut de gamme durables.",
    aboutFeat2Title: "Sur-Mesure Intégral",
    aboutFeat2Desc: "Nous fabriquons selon vos dimensions, coloris et finitions souhaités.",
    aboutFeat3Title: "Livraison Sécurisée",
    aboutFeat3Desc: "Vos pièces livrées avec un emballage de protection renforcé à votre porte.",
    aboutFeat4Title: "Créativité Moderne",
    aboutFeat4Desc: "Des designs contemporains qui suivent les dernières tendances déco mondiales.",
    
    statsProjects: "+450 Projets Livrés",
    statsRating: "4.9/5 Avis Clients",
    statsCities: "Livraison 20+ Villes",
    statsExperience: "+15 Ans d'Expérience",
    
    productsTitle: "Nos Produits & Services Phares",
    productsSubtitle: "Le façonnage d'excellence pour offrir un cachet unique à votre maison",
    
    prodCat1Title: "Cadres & Miroirs d'Exception",
    prodCat1Desc: "Miroirs ronds, rectangulaires ou formes organiques ornés de superbes cadres en bois massif ou MDF laqué, parfaits pour agrandir et illuminer vos pièces.",
    prodCat2Title: "Plateaux & Étagères Murales",
    prodCat2Desc: "Étagères flottantes robustes et plateaux de service chics mariant haute praticité et esthétique minimaliste pour organiser vos objets de décoration.",
    prodCat3Title: "Habillages Muraux & Luminaires LED",
    prodCat3Desc: "Revêtements muraux en tasseaux de bois avec rétroéclairage LED intégré, apportant un effet 3D spectaculaire et chaleureux à vos salons et chambres.",
    
    whyTitle: "Pourquoi choisir l'Atelier STROLIK ?",
    whySubtitle: "La fusion parfaite de l'amour du métier et d'une rigueur professionnelle absolue",
    whyFeat1Title: "Respect Strict des Délais",
    whyFeat1Desc: "Nous honorons votre temps et livrons tous vos projets à la date convenue, sans aucun retard.",
    whyFeat2Title: "Grande Diversité de Matériaux",
    whyFeat2Desc: "Du bois noble brut au MDF et mélaminé, nous offrons des alternatives adaptées à tous les budgets.",
    whyFeat3Title: "Équipe d'Artisans Qualifiés",
    whyFeat3Desc: "Des menuisiers et ébénistes d'expérience passionnés par les détails de finition et la précision.",
    whyFeat4Title: "Solutions Personnalisées",
    whyFeat4Desc: "Nous traduisons vos schémas, croquis ou inspirations Pinterest en de réelles merveilles physiques.",
    
    calcTitle: "Estimez le prix de votre projet sur mesure",
    calcSubtitle: "Un simulateur interactif pour budgétiser vos envies en toute transparence",
    calcDesc: "Sélectionnez le type de meuble, l'essence de bois et saisissez les dimensions en centimètres pour obtenir instantanément une estimation. Transmettez la configuration pour valider l'étude gratuite avec nos artisans.",
    calcLabelType: "Type de pièce souhaitée",
    calcLabelWood: "Essence de bois / Matériau",
    calcLabelWidth: "Largeur (cm)",
    calcLabelHeight: "Hauteur (cm)",
    calcLabelFinish: "Finition & Peinture",
    calcEstimatedPrice: "Prix indicatif estimé",
    calcPriceUnit: "Dirhams Marocains (DH)",
    calcBookCTA: "Envoyer ma demande à l'artisan",
    
    typeMirror: "Miroir décoratif sur mesure",
    typeShelf: "Étagère murale flottante",
    typeConsole: "Table console d'entrée / Salon",
    typeCladding: "Habillage mural tasseaux (au m²)",
    typeTray: "Plateau de service de luxe",
    typeCustom: "Autre meuble personnalisé",
    
    woodSolid: "Bois noble massif (Chêne / Noyer / Meranti)",
    woodPlywood: "Contreplaqué ultra-résistant (Plywood)",
    woodMDF: "MDF hydrofuge de haute précision",
    woodMelamine: "Mélaminé moderne anti-rayures",
    
    finishNatural: "Vernis transparent mat (veines apparentes)",
    finishPainted: "Laquage complet (couleurs satinées ou brillantes)",
    finishLaminate: "Revêtement stratifié (résistance quotidienne accrue)",
    
    modalTitle: "Transmettre votre projet à l'artisan",
    modalDesc: "Complétez ces informations rapides pour nous permettre d'affiner l'étude, l'approvisionnement et planifier la livraison (à Kénitra ou partout au Maroc).",
    formName: "Nom Complet",
    formPhone: "Numéro de téléphone (WhatsApp de préférence)",
    formNotes: "Notes ou demandes d'ajustements (ex: couleur spécifique, forme du cadre, etc.)",
    formSubmit: "Valider ma demande de devis",
    formSuccessMsg: "Votre demande a été envoyée avec succès ! Un artisan de l'atelier STROLIK vous contactera très rapidement sur WhatsApp.",
    formRequired: "Ce champ est obligatoire",
    
    worksTitle: "Galerie de nos réalisations réelles",
    worksSubtitle: "Photos réelles capturées directement dans notre atelier de Kénitra ou chez nos clients satisfaits",
    filterAll: "Tous",
    filterMirrors: "Miroirs & Cadres",
    filterConsoles: "Consoles & Tables",
    filterShelves: "Étagères & Plateaux",
    filterCladding: "Habillages & Lumineux",
    stateBefore: "En cours de fabrication / Brut",
    stateAfter: "Rendu final livré & posé",
    
    testTitle: "Ce que disent nos clients",
    testSubtitle: "La satisfaction de nos clients à Kénitra et à travers le Maroc est notre plus grande fierté",
    test1Name: "Amine Oudghiri",
    test1Role: "Client de Rabat - Console & Miroir",
    test1Text: "J'ai commandé une console d'entrée avec son miroir assorti. Le résultat est tout simplement splendide. La finition de la peinture et du bois est magnifique, et le délai de livraison a été respecté à la lettre.",
    test2Name: "Sara Amrani",
    test2Role: "Architecte d'Intérieur à Kénitra",
    test2Text: "En tant qu'architecte d'intérieur, je collabore régulièrement avec STROLIK. Leurs habillages muraux en tasseaux de bois et l'intégration des rubans LED sont toujours exécutés avec une précision chirurgicale.",
    test3Name: "Rachid Boukhari",
    test3Role: "Client de Casablanca - Étagères murales",
    test3Text: "Les étagères flottantes en contreplaqué durent dans le temps et supportent d'importantes charges de livres. De plus, leur plateau de service fait sensation auprès de mes convives. Bravo pour votre artisanat !",
    
    ctaBannerTitle: "Vous avez un projet en bois en tête ?",
    ctaBannerDesc: "Bénéficiez d'une étude personnalisée et gratuite. Nous vous accompagnons dans le choix des matériaux, des dimensions et du style idéal correspondant à vos goûts et à votre budget.",
    
    blogTitle: "Le Blog Conseil STROLIK",
    blogSubtitle: "Astuces et conseils d'artisans pour intégrer et entretenir le bois dans votre intérieur",
    blogPost1Title: "Comment choisir le meilleur bois pour vos étagères ?",
    blogPost1Desc: "Comprenez les différences fondamentales entre le bois massif, le MDF et le contreplaqué pour fabriquer des étagères esthétiques et ultra-solides.",
    blogPost2Title: "Sublimer son entrée avec le duo Console et Miroir",
    blogPost2Desc: "Quelques techniques d'architectes pour créer un effet d'agrandissement et une ambiance chaleureuse dès le pas de la porte.",
    blogPost3Title: "L'essor de l'habillage mural en tasseaux de bois",
    blogPost3Desc: "Découvrez comment les revêtements en tasseaux transforment un mur blanc en un chef-d'œuvre contemporain avec rétroéclairage LED.",
    blogReadMore: "Lire la suite",
    
    footerAbout: "STROLIK est un atelier marocain authentique spécialisé dans l'ébénisterie moderne et la création d'objets de décoration en bois faits main à Kénitra.",
    footerLinks: "Liens Rapides",
    footerContact: "Contact & Support",
    footerAddress: "Adresse",
    footerAddressVal: "Zone Industrielle, Bloc D, Kénitra, Maroc",
    footerPhone: "Téléphone / WhatsApp",
    footerSocial: "Suivez-nous",
    footerLegal: "Tous droits réservés à l'Atelier STROLIK © 2026. Société à Responsabilité Limitée (SARL)."
  }
};
