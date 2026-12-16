import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export const LANGS = ['fr', 'ar'] as const
export type Lang = (typeof LANGS)[number]

const STORAGE_KEY = 'darzitoun.lang'

const fr = {
  meta: {
    homeTitle: "Dar Zitoun — Huile d'olive de Sidi Bou Saïd",
    homeDescription:
      "Huile d'olive biologique, harissa et conserves tunisiennes en petites séries. Récolte 2026, Sidi Bou Saïd.",
    servicesTitle: 'Nos produits et services — Dar Zitoun',
    servicesDescription:
      'Huile d\u2019olive vierge extra, harissa maison, coffrets cadeaux et fourniture aux restaurants.',
    aboutTitle: 'La maison — Dar Zitoun',
    aboutDescription:
      'Une presse familiale à Sidi Bou Saïd, quatre générations d\u2019oléiculteurs, une récolte par an.',
    galleryTitle: 'Galerie — Dar Zitoun',
    galleryDescription: 'La presse, les oliveraies, les bocaux et les coffrets de Dar Zitoun.',
    contactTitle: 'Contact — Dar Zitoun',
    contactDescription:
      'Écrivez-nous pour une commande, un devis restaurant ou une visite de la presse à Sidi Bou Saïd.',
    notFoundTitle: 'Page introuvable — Dar Zitoun',
  },
  nav: {
    home: 'Accueil',
    services: 'Produits',
    about: 'La maison',
    gallery: 'Galerie',
    contact: 'Contact',
    menu: 'Ouvrir le menu',
    close: 'Fermer le menu',
    skip: 'Aller au contenu',
  },
  actions: {
    discover: 'Découvrir la gamme',
    whatsapp: 'Commander sur WhatsApp',
    contact: 'Nous écrire',
    seeAll: 'Tout voir',
    backHome: "Retour à l'accueil",
    retry: 'Réessayer',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    call: 'Appeler',
    map: 'Afficher la carte',
    closePhoto: 'Fermer la photo',
    nextPhoto: 'Photo suivante',
    prevPhoto: 'Photo précédente',
  },
  ui: {
    loading: 'Chargement…',
    motionOn: 'Activer les animations',
    motionOff: 'Couper les animations',
    errorTitle: 'Impossible de charger ce contenu',
    errorBody: 'Vérifiez votre connexion, puis réessayez.',
    empty: 'Rien à afficher pour le moment.',
    themeLight: 'Passer en mode clair',
    themeDark: 'Passer en mode sombre',
    language: 'Changer de langue',
    french: 'Français',
    arabic: 'العربية',
    newTab: '(nouvel onglet)',
  },
  hero: {
    eyebrow: 'Récolte 2026 · Sidi Bou Saïd',
    titleLine1: "L'huile d'olive qui",
    titleLine2: 'a le goût du temps.',
    body:
      "Nous pressons une seule fois par an, à froid, des olives de nos terrasses de Sidi Bou Saïd. Bouteilles numérotées, livrées partout en Tunisie.",
    badgeValue: '0,35 %',
    badgeLabel: "acidité libre",
    stat1: 'oliviers',
    stat2: 'générations',
    stat3: 'hectares',
    scroll: 'Faire défiler',
    cards: [
      { value: '0,35 %', label: 'Acidité libre' },
      { value: '48 h', label: 'Livraison en Tunisie' },
      { value: '2026', label: 'Récolte en cours' },
    ],
    circle: 'Récolte 2026 • Sidi Bou Saïd • ',
  },
  marquee: [
    'Récolte 2026',
    'Pression à froid',
    'Certifié biologique',
    'Bouteilles numérotées',
    'Sidi Bou Saïd',
    'Livraison 48 h',
  ],
  pillars: {
    eyebrow: 'Savoir-faire',
    title: 'Trois gestes, une seule récolte par an',
    intro:
      "Nous ne cherchons pas le volume. Chaque étape est faite à la main, du filet posé sous l'arbre jusqu'à l'étiquette collée sur la bouteille.",
    items: [
      {
        title: 'La cueillette',
        body: "Les olives sont récoltées à la main entre fin octobre et mi-novembre, sur des terrasses sèches qui n'ont jamais reçu d'irrigation.",
      },
      {
        title: 'La presse',
        body: "Le moulin tourne à moins de 27 °C, six heures après la cueillette. Une seule pression, sans additif, sans filtration agressive.",
      },
      {
        title: 'Le repos',
        body: "L'huile repose en cuve inox pendant six semaines. Nous la mettons en bouteille seulement quand le goût est stable.",
      },
    ],
  },
  services: {
    eyebrow: 'La gamme',
    title: 'Ce que nous préparons',
    intro: 'Quatre produits, une même récolte. Les prix sont donnés en dinars tunisiens, TVA incluse.',
    pageIntro:
      "Huile d'olive, harissa, conserves et coffrets. Tout est préparé dans la presse familiale, en quantités limitées.",
    detail: 'Détail',
    from: 'À partir de',
    ctaTitle: 'Une commande pour votre restaurant ou votre boutique ?',
    ctaBody:
      'Nous fournissons les fiches techniques, un échantillon gratuit et des étiquettes au nom de votre établissement dès 24 unités.',
  },
  about: {
    eyebrow: 'La maison',
    title: 'Une presse de famille, ouverte sur la mer',
    intro:
      "Dar Zitoun est une petite presse familiale de Sidi Bou Saïd. Quatre générations s'y sont succédé, la même pierre tourne encore.",
    storyTitle: 'Notre histoire',
    story1:
      "La maison a été bâtie en 1928 par un producteur d'olives du village. À l'époque, l'huile partait en jarres vers Tunis. Aujourd'hui, elle reste en bouteille et part en colis.",
    story2:
      "La quatrième génération a repris la presse en 2019. Nous avons gardé le moulin à meule de pierre et ajouté une étiqueteuse manuelle, rien de plus.",
    valuesTitle: 'Ce qui ne change pas',
    values: [
      { title: 'Une récolte par an', body: "Nous ne mélangeons jamais deux récoltes dans une même bouteille." },
      { title: 'Des prix lisibles', body: "Le prix payé à l'oléiculteur est affiché sur la fiche technique." },
      { title: 'Peu, mais bien', body: 'Nous refusons les commandes que nous ne pouvons pas produire.' },
      { title: 'La porte ouverte', body: 'La presse se visite le samedi matin, sur rendez-vous.' },
    ],
    timelineTitle: 'Quatre dates',
    timeline: [
      { year: '1928', text: "Construction de la presse et des deux terrasses d'oliviers." },
      { year: '1974', text: "Première certification de l'huile par un laboratoire tunisien." },
      { year: '2019', text: 'Reprise par la quatrième génération, passage au bio.' },
      { year: '2026', text: 'Mise en bouteille numérotée et vente directe en ligne.' },
    ],
  },
  gallery: {
    eyebrow: 'Galerie',
    title: "L'atelier en images",
    intro: 'La presse, les arbres, les bocaux. Photos prises sur place, sans mise en scène.',
    filters: { all: 'Tout', press: 'La presse', grove: 'Les oliveraies', product: 'Les produits' },
    empty: 'Aucune photo dans cette catégorie.',
  },
  testimonials: {
    eyebrow: 'Ils travaillent avec nous',
    title: 'Ce que disent nos clients',
    intro: 'Restaurants, épiceries fines et maisons d\u2019hôtes. Les marques sont fictives, comme ce site.',
    loading: 'Chargement des avis…',
    empty: "Aucun avis publié pour le moment.",
    error: "Les avis n'ont pas pu être chargés.",
    rating: 'note',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Avant de commander',
    intro: 'Six réponses qui reviennent souvent. Écrivez-nous si la vôtre manque.',
    loading: 'Chargement des questions…',
    empty: 'Aucune question publiée.',
    error: "Les questions n'ont pas pu être chargées.",
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Écrivez-nous',
    intro:
      "Nous répondons sous 24 heures ouvrables. Pour une commande urgente, WhatsApp reste le plus rapide.",
    form: {
      name: 'Nom et prénom',
      email: 'Adresse e-mail',
      phone: 'Téléphone (facultatif)',
      subject: 'Sujet',
      message: 'Message',
      subjectPlaceholder: 'Choisissez un sujet',
      subjects: ['Commande', 'Devis restaurant', 'Visite de la presse', 'Autre'],
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'vous@exemple.tn',
      phonePlaceholder: '+216 ...',
      messagePlaceholder: 'Votre message…',
      hint: 'Vos données servent seulement à répondre à votre message.',
      successTitle: 'Message reçu',
      successBody: 'Merci. Nous répondons sous 24 heures ouvrables.',
      successMailNote: 'Une copie est partie dans notre boîte de réception.',
      errorGeneric: "L'envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.",
      errorDb: "Le formulaire n'est pas encore relié à sa base de données sur cette démonstration. Écrivez-nous sur WhatsApp.",
      errorRate: 'Trop de messages envoyés. Réessayez dans un quart d\u2019heure.',
      errorValidation: 'Vérifiez les champs signalés.',
      required: 'Ce champ est obligatoire.',
      sendAnother: 'Envoyer un autre message',
    },
    errors: {
      required: 'Ce champ est obligatoire.',
      short: 'Un peu trop court.',
      long: 'Trop long.',
      email: 'Adresse e-mail invalide.',
    },
    infoTitle: 'La presse',
    address: '12, rue des Oliviers, Sidi Bou Saïd, Tunisie',
    addressNote: 'Adresse fictive, créée pour ce projet de portfolio.',
    hours: 'Samedi 9 h — 13 h, sur rendez-vous',
    email: 'no-reply@darzitoun.example',
    phone: '+216 00 000 000',
    response: 'Réponse sous 24 h',
    mapTitle: 'Carte de Sidi Bou Saïd',
    mapNote: 'La carte se charge seulement si vous cliquez.',
  },
  cta: {
    title: 'La récolte 2026 est en bouteille',
    body: 'Bouteilles numérotées, livraison en 48 h en Tunisie. Écrivez-nous pour réserver votre caisse.',
  },
  footer: {
    about: 'Presse familiale à Sidi Bou Saïd depuis 1928. Une récolte par an, sans mélange.',
    explore: 'Explorer',
    contactTitle: 'Contact',
    legal: 'Projet de portfolio, contenu fictif.',
    credit: 'Site conçu et développé par Mohamed\u00a0Aziz\u00a0Masri',
    rights: 'Tous droits réservés.',
    langNote: 'Site en français et en arabe.',
  },
  notFound: {
    code: '404',
    title: 'Cette page a été mal rangée',
    body: "Le lien est ancien ou la page a bougé. L'accueil reste le meilleur point de départ.",
  },
}

const ar: typeof fr = {
  meta: {
    homeTitle: 'دار الزيتون — زيت زيتون سيدي بوسعيد',
    homeDescription: 'زيت زيتون عضوي وهريسة ومخللات تونسية بكميات صغيرة. موسم 2026، سيدي بوسعيد.',
    servicesTitle: 'منتجاتنا وخدماتنا — دار الزيتون',
    servicesDescription: 'زيت زيتون بكر ممتاز، هريسة منزلية، علب هدايا وتوريد للمطاعم.',
    aboutTitle: 'الدار — دار الزيتون',
    aboutDescription: 'معصرة عائلية في سيدي بوسعيد، أربعة أجيال من الزيتون، موسم واحد في السنة.',
    galleryTitle: 'الألبوم — دار الزيتون',
    galleryDescription: 'المعصرة، أشجار الزيتون، البرطمانات والعلب في دار الزيتون.',
    contactTitle: 'اتصل بنا — دار الزيتون',
    contactDescription: 'اكتب لنا لطلب أو عرض سعر لمطعم أو زيارة المعصرة في سيدي بوسعيد.',
    notFoundTitle: 'الصفحة غير موجودة — دار الزيتون',
  },
  nav: {
    home: 'الرئيسية',
    services: 'المنتجات',
    about: 'الدار',
    gallery: 'الألبوم',
    contact: 'اتصل بنا',
    menu: 'فتح القائمة',
    close: 'إغلاق القائمة',
    skip: 'انتقل إلى المحتوى',
  },
  actions: {
    discover: 'اكتشف التشكيلة',
    whatsapp: 'اطلب على واتساب',
    contact: 'اكتب إلينا',
    seeAll: 'شاهد الكل',
    backHome: 'العودة إلى الرئيسية',
    retry: 'إعادة المحاولة',
    send: 'أرسل الرسالة',
    sending: 'جار الإرسال…',
    call: 'اتصل',
    map: 'إظهار الخريطة',
    closePhoto: 'إغلاق الصورة',
    nextPhoto: 'الصورة التالية',
    prevPhoto: 'الصورة السابقة',
  },
  ui: {
    loading: 'جار التحميل…',
    motionOn: 'تشغيل الحركة',
    motionOff: 'إيقاف الحركة',
    errorTitle: 'تعذّر تحميل هذا المحتوى',
    errorBody: 'تحقق من اتصالك ثم أعد المحاولة.',
    empty: 'لا يوجد ما يُعرض حاليا.',
    themeLight: 'التحويل إلى الوضع الفاتح',
    themeDark: 'التحويل إلى الوضع الداكن',
    language: 'تغيير اللغة',
    french: 'Français',
    arabic: 'العربية',
    newTab: '(نافذة جديدة)',
  },
  hero: {
    eyebrow: 'موسم 2026 · سيدي بوسعيد',
    titleLine1: 'زيت زيتون',
    titleLine2: 'بطعم الوقت.',
    body:
      'نعصر مرة واحدة في السنة، على البارد، من زيتون مصاطبنا في سيدي بوسعيد. قوارير مرقّمة، وتوصيل إلى كل تونس.',
    badgeValue: '0.35 %',
    badgeLabel: 'حموضة حرة',
    stat1: 'شجرة زيتون',
    stat2: 'أجيال',
    stat3: 'هكتارات',
    scroll: 'واصل التمرير',
    cards: [
      { value: '0.35 %', label: 'حموضة حرة' },
      { value: '48 س', label: 'توصيل في تونس' },
      { value: '2026', label: 'موسم جار' },
    ],
    circle: 'موسم 2026 • سيدي بوسعيد • ',
  },
  marquee: ['موسم 2026', 'عصر على البارد', 'معتمد عضوي', 'قوارير مرقّمة', 'سيدي بوسعيد', 'توصيل 48 ساعة'],
  pillars: {
    eyebrow: 'الحرفة',
    title: 'ثلاث حركات، وموسم واحد في السنة',
    intro: 'لا نبحث عن الكمية. كل خطوة تتم باليد، من الشبكة تحت الشجرة إلى البطاقة على القارورة.',
    items: [
      {
        title: 'الجني',
        body: 'يُجنى الزيتون باليد بين نهاية أكتوبر ومنتصف نوفمبر، من مصاطب جافة لم تُسقَ يوما.',
      },
      {
        title: 'العصر',
        body: 'المعصرة تعمل تحت 27 درجة، بعد ست ساعات من الجني. عصر واحد، بدون إضافات، وبدون تصفية قوية.',
      },
      {
        title: 'الراحة',
        body: 'يرتاح الزيت في خزان فولاذي ستة أسابيع. نعبّئه فقط عندما يثبت طعمه.',
      },
    ],
  },
  services: {
    eyebrow: 'التشكيلة',
    title: 'ما نُعدّه',
    intro: 'أربعة منتجات من نفس الموسم. الأسعار بالدينار التونسي مع الأداء.',
    pageIntro: 'زيت زيتون، هريسة، مخللات وعلب هدايا. كل شيء يُعدّ في المعصرة العائلية بكميات محدودة.',
    detail: 'التفصيل',
    from: 'بداية من',
    ctaTitle: 'طلب لمطعمك أو متجرك؟',
    ctaBody: 'نوفّر البطاقات التقنية وعيّنة مجانية وبطاقات باسم مؤسستك بداية من 24 وحدة.',
  },
  about: {
    eyebrow: 'الدار',
    title: 'معصرة عائلية تطل على البحر',
    intro: 'دار الزيتون معصرة عائلية صغيرة في سيدي بوسعيد. تعاقب عليها أربعة أجيال، والحجر نفسه ما زال يدور.',
    storyTitle: 'حكايتنا',
    story1:
      'بُنيت الدار في 1928 على يد أحد منتجي الزيتون في القرية. آنذاك كان الزيت يذهب في الجرار إلى تونس. اليوم يبقى في القارورة ويُرسل في طرود.',
    story2: 'استلم الجيل الرابع المعصرة في 2019. حافظنا على المطحنة الحجرية وأضفنا آلة لصق يدوية، لا أكثر.',
    valuesTitle: 'ما لا يتغيّر',
    values: [
      { title: 'موسم واحد', body: 'لا نخلط موسمين في قارورة واحدة أبدا.' },
      { title: 'أسعار واضحة', body: 'السعر المدفوع للفلاح مكتوب في البطاقة التقنية.' },
      { title: 'قليل ومتقن', body: 'نرفض الطلبات التي لا نستطيع تنفيذها.' },
      { title: 'الباب مفتوح', body: 'زيارة المعصرة كل سبت صباحا بموعد.' },
    ],
    timelineTitle: 'أربعة تواريخ',
    timeline: [
      { year: '1928', text: 'بناء المعصرة ومصطبتي الزيتون.' },
      { year: '1974', text: 'أول شهادة للزيت من مخبر تونسي.' },
      { year: '2019', text: 'الجيل الرابع يستلم الدار والتحول إلى العضوي.' },
      { year: '2026', text: 'تعبئة مرقّمة وبيع مباشر عبر الموقع.' },
    ],
  },
  gallery: {
    eyebrow: 'الألبوم',
    title: 'المعمل في صور',
    intro: 'المعصرة، الأشجار، البرطمانات. صور من المكان، بدون تنسيق.',
    filters: { all: 'الكل', press: 'المعصرة', grove: 'الزيتون', product: 'المنتجات' },
    empty: 'لا توجد صور في هذه الخانة.',
  },
  testimonials: {
    eyebrow: 'يتعاملون معنا',
    title: 'ماذا يقول عملاؤنا',
    intro: 'مطاعم ومتاجر وبيوت ضيافة. الأسماء والعلامات خيالية مثل هذا الموقع.',
    loading: 'جار تحميل الآراء…',
    empty: 'لا توجد آراء منشورة حاليا.',
    error: 'تعذّر تحميل الآراء.',
    rating: 'التقييم',
  },
  faq: {
    eyebrow: 'أسئلة',
    title: 'قبل الطلب',
    intro: 'ستة أسئلة تتكرر. اكتب لنا إذا نقص سؤال.',
    loading: 'جار تحميل الأسئلة…',
    empty: 'لا توجد أسئلة منشورة.',
    error: 'تعذّر تحميل الأسئلة.',
  },
  contact: {
    eyebrow: 'اتصل بنا',
    title: 'اكتب إلينا',
    intro: 'نجيب في 24 ساعة عمل. للطلب المستعجل، واتساب أسرع.',
    form: {
      name: 'الاسم واللقب',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف (اختياري)',
      subject: 'الموضوع',
      message: 'الرسالة',
      subjectPlaceholder: 'اختر موضوعا',
      subjects: ['طلب', 'عرض سعر لمطعم', 'زيارة المعصرة', 'أخرى'],
      namePlaceholder: 'اسمك',
      emailPlaceholder: 'you@example.tn',
      phonePlaceholder: '+216 ...',
      messagePlaceholder: 'رسالتك…',
      hint: 'بياناتك تُستعمل فقط للرد على رسالتك.',
      successTitle: 'وصلت الرسالة',
      successBody: 'شكرا. نجيب في 24 ساعة عمل.',
      successMailNote: 'أُرسلت نسخة إلى بريدنا.',
      errorGeneric: 'فشل الإرسال. أعد المحاولة أو اكتب لنا على واتساب.',
      errorDb: 'النموذج غير مربوط بقاعدة البيانات في هذا العرض. اكتب لنا على واتساب.',
      errorRate: 'رسائل كثيرة. أعد المحاولة بعد ربع ساعة.',
      errorValidation: 'راجع الخانات المعلّمة.',
      required: 'هذا الحقل إلزامي.',
      sendAnother: 'أرسل رسالة أخرى',
    },
    errors: {
      required: 'هذا الحقل إلزامي.',
      short: 'قصير جدا.',
      long: 'طويل جدا.',
      email: 'بريد إلكتروني غير صحيح.',
    },
    infoTitle: 'المعصرة',
    address: '12، نهج الزيتون، سيدي بوسعيد، تونس',
    addressNote: 'عنوان خيالي، أُنشئ لهذا المشروع.',
    hours: 'السبت 9 — 13، بموعد',
    email: 'no-reply@darzitoun.example',
    phone: '+216 00 000 000',
    response: 'الجواب في 24 ساعة',
    mapTitle: 'خريطة سيدي بوسعيد',
    mapNote: 'الخريطة تُحمّل فقط عند الضغط.',
  },
  cta: {
    title: 'موسم 2026 صار في القارورة',
    body: 'قوارير مرقّمة وتوصيل في 48 ساعة داخل تونس. اكتب لنا لحجز صندوقك.',
  },
  footer: {
    about: 'معصرة عائلية في سيدي بوسعيد منذ 1928. موسم واحد في السنة، بدون خلط.',
    explore: 'تصفّح',
    contactTitle: 'التواصل',
    legal: 'مشروع بورتفوليو، المحتوى خيالي.',
    credit: 'تصميم وتطوير الموقع: Mohamed\u00a0Aziz\u00a0Masri',
    rights: 'كل الحقوق محفوظة.',
    langNote: 'الموقع بالفرنسية والعربية.',
  },
  notFound: {
    code: '404',
    title: 'هذه الصفحة رُتّبت في مكان آخر',
    body: 'الرابط قديم أو تغيّرت الصفحة. الرئيسية أفضل بداية.',
  },
}

const dictionaries = { fr, ar }
export type Dictionary = typeof fr

type LangContextValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  dict: Dictionary
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LangContext = createContext<LangContextValue | null>(null)

function readStoredLang(): Lang {
  if (typeof window === 'undefined') return 'fr'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'ar' || stored === 'fr') return stored
  return navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'fr'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((current) => (current === 'fr' ? 'ar' : 'fr')), [])

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      dict: dictionaries[lang],
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): LangContextValue {
  const context = useContext(LangContext)
  if (!context) {
    throw new Error('useLang must be used inside LanguageProvider')
  }
  return context
}

/** Pick the right field of a bilingual record. */
export function pick<T>(record: Record<Lang, T>, lang: Lang): T {
  return record[lang]
}
