import type {
  BeforeAfterItem,
  BlogPost,
  Doctor,
  FaqItem,
  GalleryItem,
  Service,
  Testimonial,
} from "@/types";

export const doctors: Doctor[] = [
  {
    id: "1",
    slug: "dr-layla-hassan",
    name: { en: "Dr. Layla Hassan", ar: "د. ليلى حسن" },
    title: {
      en: "Founder & Lead Orthodontist",
      ar: "المؤسسة وأخصائية التقويم الرئيسية",
    },
    specialty: {
      en: "Orthodontics & Smile Design",
      ar: "تقويم الأسنان وتصميم الابتسامة",
    },
    bio: {
      en: "With over 15 years shaping confident smiles, Dr. Layla leads Zaytoon with a philosophy of precision, warmth, and invisible excellence. Trained internationally, she specializes in discreet aligners and complex bite correction.",
      ar: "بخبرة تتجاوز ١٥ عاماً في صياغة الابتسامات الواثقة، تقود د. ليلى زيتون بفلسفة الدقة والدفء والتميز الهادئ. متخصصة في التقويم الشفاف وتصحيح العضة المعقدة.",
    },
    qualifications: ["DDS", "MSc Orthodontics", "Invisalign Diamond Provider"],
    experienceYears: 15,
    languages: ["English", "Arabic", "French"],
    image: "/images/doctors/doctor-2.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "dr-omar-al-rashid",
    name: { en: "Dr. Omar Al-Rashid", ar: "د. عمر الراشد" },
    title: {
      en: "Implantologist & Oral Surgeon",
      ar: "أخصائي زراعة وجراحة الفم",
    },
    specialty: {
      en: "Dental Implants & Restorative",
      ar: "زراعة الأسنان والترميم",
    },
    bio: {
      en: "Dr. Omar restores function and aesthetics with meticulous implant protocols and digital planning. His calm chairside manner makes complex surgery feel effortless.",
      ar: "يعيد د. عمر الوظيفة والجمال عبر بروتوكولات زراعة دقيقة وتخطيط رقمي. أسلوبه الهادئ يجعل الجراحة المعقدة تبدو بسيطة.",
    },
    qualifications: ["DDS", "Oral Surgery Fellowship", "Digital Implantology"],
    experienceYears: 12,
    languages: ["English", "Arabic"],
    image: "/images/doctors/doctor-1.jpg",
    featured: true,
  },
  {
    id: "3",
    slug: "dr-sara-nasser",
    name: { en: "Dr. Sara Nasser", ar: "د. سارة ناصر" },
    title: {
      en: "Cosmetic & Preventive Dentist",
      ar: "طبيبة تجميل ووقاية الأسنان",
    },
    specialty: {
      en: "Smile Design & Whitening",
      ar: "تصميم الابتسامة والتبييض",
    },
    bio: {
      en: "Dr. Sara crafts natural, luminous smiles through veneers, bonding, and preventive care — always prioritizing facial harmony over trends.",
      ar: "تصمم د. سارة ابتسامات طبيعية مشرقة عبر القشور والتجميل والوقاية — مع أولوية لتناغم الوجه لا للموضة.",
    },
    qualifications: ["BDS", "Aesthetic Dentistry Diploma"],
    experienceYears: 9,
    languages: ["English", "Arabic"],
    image: "/images/doctors/doctor-3.jpg",
    featured: true,
  },
];

export const services: Service[] = [
  {
    id: "1",
    slug: "orthodontics",
    name: { en: "Orthodontics", ar: "تقويم الأسنان" },
    shortDescription: {
      en: "Discreet aligners and precision braces for lasting harmony.",
      ar: "تقويم شفاف ودقيق لتناغم دائم.",
    },
    description: {
      en: "From clear aligners to advanced fixed appliances, our orthodontic care is planned digitally and delivered with quiet luxury. Every smile is mapped for balance, bite, and facial proportion.",
      ar: "من التقويم الشفاف إلى الأجهزة المتقدمة، يُخطط علاج التقويم رقمياً ويُقدَّم بفخامة هادئة. كل ابتسامة تُصمم للتوازن والعضة وتناسب الوجه.",
    },
    duration: "6–24 months",
    image: "/images/tech/intraoral-3d-scanner.jpg",
    featured: true,
    category: "orthodontics",
    faqs: [
      {
        question: {
          en: "Are clear aligners right for me?",
          ar: "هل التقويم الشفاف مناسب لي؟",
        },
        answer: {
          en: "Most mild to moderate cases are ideal candidates. We assess digitally during your consultation.",
          ar: "معظم الحالات الخفيفة إلى المتوسطة مرشحة مثالية. نقيّم ذلك رقمياً أثناء الاستشارة.",
        },
      },
    ],
  },
  {
    id: "2",
    slug: "dental-implants",
    name: { en: "Dental Implants", ar: "زراعة الأسنان" },
    shortDescription: {
      en: "Permanent, natural-feeling tooth replacement.",
      ar: "تعويض دائم وطبيعي للأسنان.",
    },
    description: {
      en: "We restore missing teeth with titanium precision and ceramic artistry. Guided surgery and 3D planning ensure comfort, longevity, and a result indistinguishable from nature.",
      ar: "نعيد الأسنان المفقودة بدقة التيتانيوم وفن السيراميك. الجراحة الموجهة والتخطيط ثلاثي الأبعاد يضمنان الراحة والاستمرارية ونتيجة طبيعية.",
    },
    duration: "3–6 months",
    image: "/images/tech/cbct-3d-scanner.jpg",
    featured: true,
    category: "implants",
  },
  {
    id: "3",
    slug: "smile-designing",
    name: { en: "Smile Designing", ar: "تصميم الابتسامة" },
    shortDescription: {
      en: "Bespoke veneers and whitening for luminous confidence.",
      ar: "قشور وتبييض مخصصان لثقة مشرقة.",
    },
    description: {
      en: "Our smile design process blends facial analysis, digital mockups, and handcrafted ceramics — so your new smile feels unmistakably yours.",
      ar: "عملية تصميم الابتسامة تجمع تحليل الوجه والنماذج الرقمية والسيراميك اليدوي — لتبدو ابتسامتك الجديدة ملكك تماماً.",
    },
    duration: "2–4 weeks",
    image: "/images/tech/smile-design-station.jpg",
    featured: true,
    category: "cosmetic",
  },
  {
    id: "4",
    slug: "general-dentistry",
    name: { en: "General Dentistry", ar: "طب الأسنان العام" },
    shortDescription: {
      en: "Preventive care that protects long-term oral health.",
      ar: "رعاية وقائية تحمي صحة الفم على المدى الطويل.",
    },
    description: {
      en: "Cleanings, fillings, and comprehensive exams in a calm, spa-like setting — because excellence begins with prevention.",
      ar: "تنظيف وحشوات وفحوصات شاملة في أجواء هادئة — لأن التميز يبدأ بالوقاية.",
    },
    duration: "30–90 min",
    image: "/images/clinic/treatment-suite-1.jpg",
    featured: false,
    category: "general",
  },
  {
    id: "5",
    slug: "pediatric-dentistry",
    name: { en: "Pediatric Dentistry", ar: "طب أسنان الأطفال" },
    shortDescription: {
      en: "Gentle care that builds lifelong dental confidence.",
      ar: "رعاية لطيفة تبني ثقة أسنان تدوم.",
    },
    description: {
      en: "We welcome young patients with patience and play — creating positive first experiences that last a lifetime.",
      ar: "نستقبل الصغار بالصبر والمرح — لتجارب أولى إيجابية تدوم مدى الحياة.",
    },
    duration: "30–60 min",
    image: "/images/clinic/consultation-1.jpg",
    featured: false,
    category: "pediatric",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Amira K.",
    role: { en: "Invisalign Patient", ar: "مريضة تقويم شفاف" },
    quote: {
      en: "Zaytoon feels like a private atelier for smiles. Every visit was calm, precise, and genuinely luxurious.",
      ar: "زيتون يشبه محترفاً خاصاً للابتسامات. كل زيارة كانت هادئة ودقيقة وفاخرة حقاً.",
    },
    rating: 5,
    featured: true,
  },
  {
    id: "2",
    name: "James R.",
    role: { en: "Implant Patient", ar: "مريض زراعة" },
    quote: {
      en: "I expected clinical excellence. I didn't expect how thoughtfully beautiful the entire experience would feel.",
      ar: "توقعت التميز الطبي. لم أتوقع أن تكون التجربة بأكملها بهذا الجمال المدروس.",
    },
    rating: 5,
    featured: true,
  },
  {
    id: "3",
    name: "Noura A.",
    role: { en: "Smile Design", ar: "تصميم ابتسامة" },
    quote: {
      en: "My veneers look completely natural. Friends notice I look rested — not that I've had work done.",
      ar: "قشوري تبدو طبيعية تماماً. يقول الأصدقاء إنني أبدو مرتاحة — لا أنني أجريت علاجاً.",
    },
    rating: 5,
    featured: true,
  },
];

export const faqs: FaqItem[] = [
  {
    id: "1",
    question: {
      en: "How do I book an appointment?",
      ar: "كيف أحجز موعداً؟",
    },
    answer: {
      en: "Use our online booking form, WhatsApp, or call us directly. Our reception team confirms within business hours.",
      ar: "استخدم نموذج الحجز أو واتساب أو اتصل بنا مباشرة. يؤكد فريق الاستقبال خلال ساعات العمل.",
    },
    category: "general",
  },
  {
    id: "2",
    question: {
      en: "Do you offer clear aligners?",
      ar: "هل تقدمون التقويم الشفاف؟",
    },
    answer: {
      en: "Yes. We are an Invisalign Diamond Provider and also offer other premium clear aligner systems.",
      ar: "نعم. نحن مزود إنفيزالاين دايموند ونقدم أنظمة تقويم شفاف فاخرة أخرى.",
    },
    category: "orthodontics",
  },
  {
    id: "3",
    question: {
      en: "Is parking available?",
      ar: "هل تتوفر مواقف سيارات؟",
    },
    answer: {
      en: "Complimentary valet and covered parking are available for all patients.",
      ar: "تتوفر خدمة صف سيارات ومواقف مغطاة مجاناً لجميع المرضى.",
    },
    category: "visit",
  },
  {
    id: "4",
    question: {
      en: "Do you accept insurance?",
      ar: "هل تقبلون التأمين؟",
    },
    answer: {
      en: "We work with major insurers and can provide detailed invoices for reimbursement. Contact reception for your plan.",
      ar: "نتعامل مع كبرى شركات التأمين ويمكننا توفير فواتير مفصلة للاسترداد. تواصل مع الاستقبال لخطتك.",
    },
    category: "billing",
  },
  {
    id: "5",
    question: {
      en: "How long does a consultation take?",
      ar: "كم تستغرق الاستشارة؟",
    },
    answer: {
      en: "A first consultation typically lasts 45–60 minutes, including imaging and a personalized treatment discussion.",
      ar: "تستغرق الاستشارة الأولى عادة ٤٥–٦٠ دقيقة تشمل التصوير ومناقشة خطة علاجية شخصية.",
    },
    category: "general",
  },
  {
    id: "6",
    question: {
      en: "Is treatment painful?",
      ar: "هل العلاج مؤلم؟",
    },
    answer: {
      en: "We prioritize comfort with gentle techniques, sedation options when needed, and a calm clinical environment.",
      ar: "نولي الراحة أولوية عبر تقنيات لطيفة وخيارات التهدئة عند الحاجة وبيئة سريرية هادئة.",
    },
    category: "care",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "invisible-orthodontics-guide",
    title: {
      en: "The Quiet Art of Invisible Orthodontics",
      ar: "فن التقويم الشفاف الهادئ",
    },
    excerpt: {
      en: "How clear aligners reshape your smile without interrupting your life.",
      ar: "كيف يعيد التقويم الشفاف تشكيل ابتسامتك دون إزعاج حياتك.",
    },
    content: {
      en: `Clear aligners have transformed modern orthodontics — offering discretion without sacrificing precision.

At Zaytoon, every aligner journey begins with a digital scan and facial analysis. We map tooth movement week by week, ensuring your bite, smile arc, and profile evolve in harmony.

## What to expect

Treatment typically spans 6 to 18 months depending on complexity. You'll wear trays 20–22 hours a day, switching every 1–2 weeks as directed.

## Why digital planning matters

Three-dimensional prediction lets us preview outcomes before the first tray. That means fewer surprises and a finish that feels intentional — never rushed.

## Caring for your aligners

Rinse after meals, brush gently, and store trays in their case. Avoid hot water, which can warp the material.

If you're considering a quieter path to alignment, book a consultation — we'll show you a preview of your future smile.`,
      ar: `غيّر التقويم الشفاف طب الأسنان الحديث — مانحاً الخصوصية دون التضحية بالدقة.

في زيتون، تبدأ كل رحلة بمسح رقمي وتحليل للوجه. نخطط حركة الأسنان أسبوعاً بأسبوع لضمان تناغم العضة وقوس الابتسامة والملامح.

## ماذا تتوقع

يستمر العلاج عادة من ٦ إلى ١٨ شهراً حسب التعقيد. ترتدي القوالب ٢٠–٢٢ ساعة يومياً مع تبديلها كل ١–٢ أسبوع.

## لماذا يهم التخطيط الرقمي

التنبؤ ثلاثي الأبعاد يتيح معاينة النتيجة قبل أول قالب. أقل مفاجآت ونهاية مدروسة.

إذا كنت تفكر في مسار أهدأ للاستقامة، احجز استشارة — سنعرض لك معاينة ابتسامتك المستقبلية.`,
    },
    coverImage: "/images/blog/post-1.jpg",
    author: "Dr. Layla Hassan",
    category: "Orthodontics",
    tags: ["aligners", "smile", "orthodontics"],
    publishedAt: "2026-06-12",
    featured: true,
  },
  {
    id: "2",
    slug: "dental-implants-explained",
    title: {
      en: "Dental Implants, Explained with Care",
      ar: "زراعة الأسنان بشرح هادئ",
    },
    excerpt: {
      en: "A clear guide to replacing missing teeth with lasting confidence.",
      ar: "دليل واضح لتعويض الأسنان المفقودة بثقة دائمة.",
    },
    content: {
      en: `Missing teeth affect more than appearance — they change how you chew, speak, and how bone supports your face over time.

Implants are titanium roots placed into the jaw, topped with a custom ceramic crown. When planned digitally, the result feels and functions like a natural tooth.

## The Zaytoon approach

We use CBCT imaging and guided surgery to place implants with millimetre accuracy. Healing is monitored carefully before the final restoration.

## Longevity

With excellent hygiene and regular reviews, implants can last decades. Think of them as a long-term investment in comfort and presence.

Ready to explore whether implants are right for you? Our team is here to walk you through every step.`,
      ar: `الأسنان المفقودة تؤثر أكثر من المظهر — تغيّر المضغ والكلام ودعم العظم للوجه.

الزراعة جذور تيتانيوم تُثبت في الفك مع تاج سيراميكي مخصص. بالتخطيط الرقمي تبدو وتعمل كالسن الطبيعي.

## نهج زيتون

نستخدم التصوير المقطعي والجراحة الموجهة لدقة بالمليمتر. نراقب الشفاء بعناية قبل الترميم النهائي.

هل تريد معرفة إن كانت الزراعة مناسبة لك؟ فريقنا يرافقك في كل خطوة.`,
    },
    coverImage: "/images/blog/post-2.jpg",
    author: "Dr. Omar Al-Rashid",
    category: "Implants",
    tags: ["implants", "restorative"],
    publishedAt: "2026-05-28",
    featured: true,
  },
  {
    id: "3",
    slug: "designing-a-natural-smile",
    title: {
      en: "Designing a Smile That Still Feels Like You",
      ar: "تصميم ابتسامة تظل تشبهك",
    },
    excerpt: {
      en: "Why the best cosmetic dentistry never looks cosmetic.",
      ar: "لماذا أفضل تجميل للأسنان لا يبدو تجميلياً.",
    },
    content: {
      en: `The finest smile design is invisible as work — visible only as confidence.

We study lip dynamics, tooth proportions, and skin tone before recommending veneers, bonding, or whitening. Digital mockups let you approve the vision before anything is permanent.

Natural always wins over dramatic. That is the Zaytoon standard.`,
      ar: `أفضل تصميم ابتسامة يكون غير مرئي كعمل — ومرئياً فقط كثقة.

ندرس حركة الشفاه ونسب الأسنان ولون البشرة قبل اقتراح القشور أو التجميل أو التبييض. النماذج الرقمية تتيح الموافقة قبل أي شيء دائم.

الطبيعي يتفوق دائماً على المبالغ فيه. هذا معيار زيتون.`,
    },
    coverImage: "/images/gallery/smile-1.jpg",
    author: "Dr. Sara Nasser",
    category: "Cosmetic",
    tags: ["veneers", "smile-design"],
    publishedAt: "2026-04-15",
    featured: false,
  },
];

export const gallery: GalleryItem[] = [
  {
    id: "1",
    src: "/images/hero/hero-main.jpg",
    alt: { en: "Main Reception & Brand Wall", ar: "استقبال العيادة الرئيسي واللوحة الذهبية" },
    category: "clinic",
  },
  {
    id: "2",
    src: "/images/clinic/reception-lounge.jpg",
    alt: { en: "Patient Lounge & Waiting Area", ar: "استراحة المرضى وصالة الانتظار" },
    category: "clinic",
  },
  {
    id: "3",
    src: "/images/clinic/consultation-2.jpg",
    alt: { en: "Executive Doctor Consultation Suite", ar: "جناح استشارة الطبيب التنفيذي" },
    category: "clinic",
  },
  {
    id: "4",
    src: "/images/clinic/treatment-suite-1.jpg",
    alt: { en: "Premium Dental Treatment Suite", ar: "جناح العلاج الفاخر" },
    category: "clinic",
  },
  {
    id: "5",
    src: "/images/tech/cbct-3d-scanner.jpg",
    alt: { en: "ACTEON X-MIND trium 3D CBCT Scanner", ar: "جهاز الأشعة المقطعية ثلاثية الأبعاد" },
    category: "tech",
  },
  {
    id: "6",
    src: "/images/tech/intraoral-3d-scanner.jpg",
    alt: { en: "3D Intraoral Digital Scanner", ar: "ماسح فموي ثلاثي الأبعاد" },
    category: "tech",
  },
  {
    id: "7",
    src: "/images/tech/intraoral-3d-scan-model.jpg",
    alt: { en: "HELIOS 3D Digital Teeth Scan", ar: "نموذج الأسنان الرقمي ثلاثي الأبعاد" },
    category: "tech",
  },
  {
    id: "8",
    src: "/images/tech/smile-design-station.jpg",
    alt: { en: "Digital Smile Design Workstation", ar: "محطة تصميم الابتسامة الرقمية" },
    category: "tech",
  },
  {
    id: "9",
    src: "/images/tech/3d-printing-lab.jpg",
    alt: { en: "In-House 3D Dental Printing Lab", ar: "مختبر الطباعة ثلاثية الأبعاد بالعيادة" },
    category: "tech",
  },
  {
    id: "10",
    src: "/images/tech/aligner-moulding.jpg",
    alt: { en: "MINISTAR S Aligner Moulding System", ar: "نظام تصنيع التقويم الشفاف" },
    category: "tech",
  },
  {
    id: "11",
    src: "/images/tech/laser-surgery-console.jpg",
    alt: { en: "Advanced Touchscreen Laser Console", ar: "وحدة الليزر والجراحة الرقمية" },
    category: "tech",
  },
  {
    id: "12",
    src: "/images/gallery/ortho-models.jpg",
    alt: { en: "Orthodontic & Typodont Models", ar: "نماذج تقويم ومجسمات الأسنان" },
    category: "tech",
  },
  {
    id: "13",
    src: "/images/clinic/treatment-suite-2.jpg",
    alt: { en: "Modern Dental Chair Suite", ar: "كرسي العلاج الحديث" },
    category: "clinic",
  },
  {
    id: "14",
    src: "/images/clinic/corridor.jpg",
    alt: { en: "Clinic Architectural Corridor", ar: "ممر العيادة والتصميم المعماري" },
    category: "clinic",
  },
  {
    id: "15",
    src: "/images/clinic/consultation-1.jpg",
    alt: { en: "Doctor Consultation Room", ar: "غرفة استشارة الطبيب" },
    category: "clinic",
  },
  {
    id: "16",
    src: "/images/tech/intraoral-xray.jpg",
    alt: { en: "FONA Intraoral Wall X-Ray Unit", ar: "جهاز الأشعة الفموية الحائطي" },
    category: "tech",
  },
];

export const beforeAfter: BeforeAfterItem[] = [
  {
    id: "1",
    title: { en: "Clear Aligner Transformation", ar: "تحول بالتقويم الشفاف" },
    before: "/images/before-after/before-1.jpg",
    after: "/images/before-after/after-1.jpg",
    treatment: { en: "Invisalign · 14 months", ar: "إنفيزالاين · ١٤ شهراً" },
  },
  {
    id: "2",
    title: { en: "Smile Design Veneers", ar: "قشور تصميم الابتسامة" },
    before: "/images/before-after/before-1.jpg",
    after: "/images/gallery/smile-1.jpg",
    treatment: { en: "Porcelain veneers · 3 weeks", ar: "قشور بورسلين · ٣ أسابيع" },
  },
];

export function getDoctor(slug: string) {
  return doctors.find((d) => d.slug === slug);
}

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function t(localized: { en: string; ar: string }, locale: string) {
  return locale === "ar" ? localized.ar : localized.en;
}
