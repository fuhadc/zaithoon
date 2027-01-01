import type {
  BeforeAfterItem,
  BlogPost,
  Doctor,
  FaqItem,
  GalleryItem,
  Service,
  Testimonial,
} from "@/types";
import { orthodonticsContent } from "./services/orthodontics";

export const doctors: Doctor[] = [
  {
    id: "1",
    slug: "dr-nishad-methar",
    name: { en: "Dr. Nishad Methar", ar: "د. نشاد ميثار" },
    title: {
      en: "Orthodontist and Managing Director",
      ar: "أخصائي تقويم الأسنان والعضو المنتدب",
    },
    specialty: {
      en: "Orthodontist",
      ar: "أخصائي تقويم الأسنان",
    },
    bio: {
      en: "Dr. Nishad Methar is the Orthodontist and Managing Director at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. With over 15 years of clinical experience, he focuses on digital orthodontic planning, clear aligners, fixed braces, and bite correction for children, teens, and adults — using 3D intraoral scanning and CBCT imaging to map predictable tooth movement.",
      ar: "د. نشاد ميثار هو أخصائي تقويم الأسنان والعضو المنتدب في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. بخبرة سريرية تتجاوز ١٥ عاماً، يركز على التخطيط الرقمي لتقويم الأسنان والتقويم الشفاف والتقويم الثابت وتصحيح العضة للأطفال والمراهقين والبالغين، باستخدام الماسح الفموي ثلاثي الأبعاد والتصوير المقطعي CBCT.",
    },
    qualifications: ["Specialist Orthodontist", "Managing Director"],
    experienceYears: 15,
    languages: ["English", "Arabic"],
    image: "/images/doctors/doctor-1.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "dr-amal-raj-a",
    name: { en: "Dr. Amal Raj A", ar: "د. أمل راج أ" },
    title: {
      en: "General Dentist | BDS",
      ar: "طبيب أسنان عام | بكالوريوس طب وجراحة الأسنان (BDS)",
    },
    specialty: {
      en: "General Dentist | BDS",
      ar: "طبيب أسنان عام | بكالوريوس طب وجراحة الأسنان (BDS)",
    },
    bio: {
      en: "Dr. Amal Raj A is a General Dentist with over 8 years of clinical experience, including more than 3½ years in Oman. He has special expertise in surgical tooth extractions and advanced root canal treatments. Known for his calm and patient-centered approach, he is committed to providing precise, ethical, and personalized dental care while prioritizing patient comfort and long-term oral health.",
      ar: "الدكتور أمل راج أ طبيب أسنان عام يتمتع بخبرة سريرية تزيد عن 8 سنوات، منها أكثر من 3 سنوات ونصف في سلطنة عُمان. يتمتع بخبرة خاصة في خلع الأسنان الجراحي وعلاجات جذور الأسنان المتقدمة. ويتميز بأسلوبه الهادئ ونهجه الذي يركز على المريض، مع حرصه على تقديم رعاية أسنان دقيقة وأخلاقية ومخصصة، مع إعطاء الأولوية لراحة المريض وصحة الفم والأسنان على المدى الطويل.",
    },
    qualifications: ["BDS"],
    experienceYears: 8,
    languages: ["English", "Arabic"],
    image: "/images/doctors/doctor-2.jpg",
    featured: true,
  },
  {
    id: "3",
    slug: "ashil-m-moithu",
    name: { en: "Ashil M Moithu", ar: "أشيل م. مويثو" },
    title: {
      en: "General Dentist | BDS",
      ar: "طبيبة أسنان عامة | بكالوريوس طب وجراحة الأسنان (BDS)",
    },
    specialty: {
      en: "General Dentist",
      ar: "طبيبة أسنان عامة | BDS",
    },
    bio: {
      en: "Dr. Ashil M. Moithu is a skilled General Dentist with 8 years of clinical experience, including over 6 years of experience in India. She provides comprehensive, evidence-based dental care with a gentle and patient-focused approach. Her clinical expertise includes preventive, restorative, aesthetic and pediatric dentistry, as well as root canal treatments, extractions, teeth whitening, and emergency dental care. She is committed to providing personalized, ethical treatment while prioritizing patient comfort and long-term oral health.",
      ar: "الدكتورة أشيل م. مويثو طبيبة أسنان عامة تتمتع بخبرة سريرية تمتد إلى 8 سنوات، منها أكثر من 6 سنوات من الخبرة في الهند. تقدم رعاية شاملة للأسنان قائمة على الأدلة العلمية، بأسلوب هادئ يركز على راحة المريض واحتياجاته. تشمل خبرتها السريرية طب الأسنان الوقائي والترميمي والتجميلي وطب أسنان الأطفال، بالإضافة إلى علاج جذور الأسنان، وخلع الأسنان، وتبييض الأسنان، وعلاج حالات طوارئ الأسنان. وتحرص على تقديم علاج شخصي وأخلاقي مع الاهتمام بصحة الفم والأسنان على المدى الطويل.",
    },
    qualifications: ["BDS"],
    experienceYears: 8,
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
    ...orthodonticsContent,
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
      en: "Book online on our booking page, message us on WhatsApp, or call +968 9280 0161. We're open Saturday to Thursday, 9:00 to 13:00 and 16:30 to 21:00, and closed on Friday.",
      ar: "احجز عبر صفحة الحجز، أو راسلنا على واتساب، أو اتصل على ‎+968 9280 0161‎. نعمل من السبت إلى الخميس، من ٩:٠٠ إلى ١٣:٠٠ ومن ١٦:٣٠ إلى ٢١:٠٠، والجمعة مغلق.",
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
      en: "Yes. Clear aligner treatment is planned and overseen by our orthodontist, Dr. Nishad Methar, using a 3D digital scan of your teeth.",
      ar: "نعم. يخطط لعلاج التقويم الشفاف ويشرف عليه أخصائي التقويم لدينا د. نشاد ميثار باستخدام مسح رقمي ثلاثي الأبعاد لأسنانك.",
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
      en: "Patient parking is available near the clinic on Al Amerat - Al Ghubra Road. Message us on WhatsApp or call +968 9280 0161 if you need directions.",
      ar: "تتوفر مواقف قريبة من العيادة على طريق العامرات - الغبرة. راسلنا على واتساب أو اتصل على ‎+968 9280 0161‎ لأي إرشادات للوصول.",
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
      en: "We provide itemized treatment invoices and medical reports you can submit for insurance reimbursement. Contact reception on +968 9280 0161 to check your plan.",
      ar: "نوفر فواتير علاجية مفصلة وتقارير طبية يمكنك تقديمها للمطالبة بالتأمين. تواصل مع الاستقبال على ‎+968 9280 0161‎ للاستفسار عن خطتك.",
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
      en: "A first consultation typically takes 30–45 minutes, including an oral exam, any X-rays or 3D scans needed, and a clear treatment plan.",
      ar: "تستغرق الاستشارة الأولى عادة ٣٠–٤٥ دقيقة، وتشمل فحص الفم وأي أشعة أو مسح ثلاثي الأبعاد لازم وخطة علاجية واضحة.",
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
      en: "We prioritize comfort with gentle techniques, local anaesthetic when needed, and a calm clinical environment.",
      ar: "نولي الراحة أولوية عبر تقنيات لطيفة والتخدير الموضعي عند الحاجة وبيئة سريرية هادئة.",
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
      en: `Clear aligners have changed how adults and teenagers straighten their teeth in Al Amerat and across Muscat. Instead of fixed brackets and wires, treatment relies on a sequence of thin, transparent trays shaped specifically for your bite. At Zaytoon Dental Clinic And Orthodontic Center, our [clear aligners](/services/clear-aligners) cases are planned directly by our orthodontist, Dr. Nishad Methar, after a full clinical exam and digital scan.

## Who clear aligners are built for

Many patients visit us thinking clear aligners only handle minor front-tooth crowding. In reality, modern staging allows us to address spacing, mild-to-moderate crowding, crossbites, deep bites, and relapse after childhood braces. During your assessment, we check both tooth alignment and jaw balance — and if fixed appliances will deliver a safer, faster, or more predictable correction, we explain why [metal braces](/services/metal-braces) or [ceramic braces](/services/ceramic-braces) might be the better fit.

The biggest deciding factor is not age; it is consistency. Because aligners are removable, they only move teeth while they sit in your mouth. Patients who wear their trays 20 to 22 hours every day — removing them only to eat, drink hot or coloured beverages, and brush — stay right on schedule. If you know you are likely to leave trays in a napkin at lunch or forget them during busy weeks, fixed braces remove that daily guesswork.

## How digital 3D planning works

We begin with a digital impression using our [intraoral 3D scanner](/technology/intraoral-3d-scanner) instead of traditional putty moulds. Within minutes, the scan produces an accurate 3D model of your upper and lower arches without gagging or messy trays. Where roots, bone support, or impacted teeth need closer evaluation, we pair that scan with [CBCT 3D imaging](/technology/cbct-3d-imaging) so no movement is planned blindly.

Using that model, Dr. Nishad maps each stage of tooth movement before your first tray is made. You can see the planned sequence on screen, understand whether small tooth-coloured attachments are needed to guide rotation or vertical control, and review whether minimal enamel polishing between tight contacts is helpful to create room without extractions. Before anything starts, we put the expected timeline and total treatment fee clearly on the table.

## What everyday life feels like in aligners

Most patients adjust to speaking with aligners within two or three days. Each new tray applies gentle, controlled pressure for the first 48 hours as teeth settle into the next micro-position, then feels neutral until the next switch — usually every one to two weeks depending on your case. Because there are no brackets or sharp wires, cheek and lip irritation is noticeably lower than with conventional braces.

- **Eating without restrictions:** Take trays out for meals, enjoy normal foods without worrying about breaking a bracket, brush or rinse after eating, and put the trays back in.
- **Simple hygiene:** Brush and floss normally without threading floss around wires, which makes keeping gums calm much easier during treatment.
- **Predictable check-ups:** Brief review visits every 6 to 8 weeks allow us to verify that every tooth is tracking as planned, check gum health, and hand over your next set of trays.
- **Travel-friendly routine:** If your work takes you outside Muscat for a few weeks, aligner check-ups can often be spaced neatly around your schedule once the fit is confirmed.

## Clear aligners versus braces: making an honest choice

Patients often ask whether clear aligners take longer than fixed braces. For straightforward spacing or mild crowding, aligners and braces frequently finish in a comparable timeframe of 6 to 14 months. For more complex bite shifts, rotated premolars, or significant vertical corrections, fixed braces sometimes move teeth more efficiently or provide finer root control. Having an orthodontist evaluate both options side by side protects you from choosing a method that looks appealing on paper but struggles with your specific bite.

If your gums show bleeding or tartar build-up before orthodontic movement begins, we also recommend a quick session of [teeth scaling and polishing](/services/teeth-scaling-polishing) and a routine [dental exam](/services/dental-exam) first. Healthy bone and calm gums respond far better to gentle orthodontic forces than inflamed tissue.

## Why retainers matter once alignment finishes

Teeth have elastic fibres around their roots and natural bite forces that continue long after orthodontic treatment ends. Without retention, front teeth tend to drift gradually back toward their starting positions over the months and years that follow. Regardless of whether you finish with clear aligners or braces, wearing custom [retainers](/services/retainers) protects the result you worked for. At the end of active movement, we take a fresh 3D scan of your finished smile and fabricate retainers designed to fit comfortably while you sleep.

## Booking an orthodontic consultation in Al Amerat

If you are weighing [orthodontics](/services/orthodontics) for yourself or your teenager, start with a clear diagnosis rather than guesswork. Book a consultation at our clinic on Al Amerat - Al Ghubra Road, Muscat, and we will inspect your bite, take any scans needed, and give you a transparent comparison of aligners, braces, expected duration, and total cost.`,
      ar: `غيّر التقويم الشفاف طريقة تقويم الأسنان للبالغين والمراهقين في العامرات ومسقط. بدلاً من الحاصرات والأسلاك الثابتة، يعتمد العلاج على سلسلة من القوالب الشفافة الرقيقة المصممة خصيصاً لعضتك. في مركز زيتون لطب الأسنان والتقويم، يخطط د. نشاد ميثار لحالات [التقويم الشفاف](/services/clear-aligners) مباشرة بعد فحص سريري كامل ومسح رقمي.

## لمن يناسب التقويم الشفاف

يعتقد كثيرون أن التقويم الشفاف يعالج الفراغات البسيطة فقط، لكن التخطيط الرقمي الحديث يتيح علاج التزاحم البسيط والمتوسط والفراغات وبعض حالات العضة المعكوسة أو العميقة أو الانتكاس بعد تقويم سابق. وخلال التقييم نفحص توازن الأسنان والفكين، وإذا كان التقويم الثابت أدق لحالتك نوضح لك الخيارات مثل [التقويم المعدني](/services/metal-braces) أو [التقويم الخزفي](/services/ceramic-braces).

العامل الأهم في نجاح التقويم الشفاف هو الالتزام بالارتداء من ٢٠ إلى ٢٢ ساعة يومياً، مع نزع القوالب فقط عند الأكل والشرب الساخن وتنظيف الأسنان.

## كيف يعمل التخطيط ثلاثي الأبعاد

نبدأ بأخذ طبعة رقمية عبر [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) بدلاً من المعجون التقليدي. وعند الحاجة لفحص الجذور أو العظم نستخدم [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging). وبناءً على هذا النموذج يضع الطبيب خطة حركة الأسنان أسبوعاً بأسبوع ويمكنك معاينة النتيجة المتوقعة والتكلفة الكاملة قبل البدء.

## الحياة اليومية والمثبت بعد العلاج

يتأقلم معظم المرضى خلال يومين أو ثلاثة، مع ضغط خفيف في أول ٤٨ ساعة من كل قالب جديد. وبعد انتهاء الحركة النشطة تبقى [المثبتات](/services/retainers) ضرورية للحفاظ على استقامة الأسنان ومنع تحركها مجدداً. احجز استشارة [تقويم الأسنان](/services/orthodontics) في العامرات لنضع لك خطة واضحة.`,
    },
    coverImage: "/images/blog/post-1.jpg",
    author: "Dr. Nishad Methar",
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
      en: `Losing a single tooth — or several teeth — changes far more than what shows when you smile. Neighbouring teeth gradually tilt into the open space, opposing teeth can drift downward into the gap, chewing shifts to one side, and the jawbone under the missing root begins to shrink from lack of stimulation. Understanding how [dental implants](/services/dental-implants) work helps you compare them calmly against bridges or removable dentures before deciding what feels right for your mouth.

## What a dental implant actually is

A dental implant replaces a missing tooth in three distinct parts rather than resting on neighbouring teeth or gums:

- **The implant fixture:** a small biocompatible titanium post placed gently into the jawbone where the natural root used to sit. Over time, bone heals tightly against its surface.
- **The abutment:** a precision connector attached once the bone has integrated securely around the post.
- **The final crown:** a custom shade-matched restoration crafted to blend with your surrounding teeth — built to the same aesthetic and bite standards as our [dental crowns](/services/dental-crowns).

Unlike a traditional [dental bridge](/services/dental-bridges), an implant stands independently, so healthy teeth on either side of the gap do not need to be shaped down to carry the replacement. When several teeth or an entire arch are missing, fewer implants can sometimes support a fixed bridge or [All-on-4 dental implants](/services/all-on-4-dental-implants), avoiding loose removable plates.

## Checking bone volume with 3D CBCT imaging

Before recommending an implant, we evaluate both gum health and bone volume carefully. A flat two-dimensional X-ray shows vertical height, but it cannot measure bone thickness or show the exact three-dimensional path of nerves and sinus cavities. At Zaytoon, we use [CBCT 3D imaging](/technology/cbct-3d-imaging) combined with a digital scan from our [intraoral 3D scanner](/technology/intraoral-3d-scanner) so we can measure available bone to the millimetre and plan the safest implant position before your appointment day.

If a tooth was lost years ago and the ridge has narrowed, we explain honestly whether bone grafting is advisable first, or whether a fixed bridge or well-fitted [dentures](/services/dentures) makes more practical sense for your health, budget, and timeline. Good medical history matters too: uncontrolled diabetes, heavy smoking, or active gum infection need to be addressed before implant placement so healing stays predictable.

## Step by step: what the timeline looks like

Most single-implant cases follow a calm, staged sequence so the jawbone heals without premature chewing load:

- **Consultation and 3D planning:** a thorough exam, CBCT scan, review of medical history, and a written timeline and fee breakdown before any procedure is booked.
- **Gentle placement:** performed under local anaesthetic; most patients compare the post-visit soreness over the next couple of days to a routine [tooth extraction](/services/tooth-extraction), easily managed with standard pain relief.
- **Healing and integration:** typically 8 to 16 weeks while the surrounding bone bonds naturally to the titanium surface. Where a visible front tooth is involved, we discuss temporary aesthetic options so you do not have to walk out with an obvious gap.
- **Digital scan and final crown:** once stability is confirmed, we scan the site digitally without messy impression paste and fit your custom ceramic crown, checking bite contacts carefully so you do not overload the new tooth.

## Can an implant replace a failing tooth straight away?

When a tooth has fractured or cannot be saved even with [root canal treatment](/services/root-canal-treatment), patients often ask whether an implant can go in on the same day as the extraction. In selected cases with thick bone and no acute infection, immediate placement is possible. Where infection is present or bone walls are thin, removing the tooth gently, letting the site calm down for a few weeks, and placing the implant into healthy bone gives a far steadier long-term foundation.

## How implants compare with bridges and dentures

Patients often ask why they should choose an implant if a bridge is quicker. A dental bridge can usually be finished in two to three weeks because it relies on crowns cemented onto the teeth next to the gap, which makes sense when those neighbouring teeth already need crowns. However, if the adjacent teeth are completely untouched, keeping them intact and placing an independent implant preserves their natural enamel and stimulates the bone underneath the missing tooth.

Removable partial or full dentures remain a practical, non-surgical option when multiple teeth are missing or when bone or budget makes surgery unsuitable. For patients who struggle with a loose lower denture, placing implants to anchor an overdenture or fixed full-arch bridge restores far steadier biting comfort without adhesive.

## Looking after your implant long term

An implant crown cannot develop cavities, but the gums and bone supporting it still behave like natural tissues. Plaque left around the neck of an implant can irritate the gums just as it does around natural teeth. Daily brushing, flossing or interdental brushes, and regular professional [teeth scaling and polishing](/services/teeth-scaling-polishing) keep the surrounding tissue healthy. If you grind your teeth at night, wearing a protective night guard helps prevent chipped porcelain or excess force on the implant screw.

With healthy gums and periodic check-ups, implants are built for long-term comfort and natural chewing. Book a consultation at our clinic on Al Amerat - Al Ghubra Road, Muscat, to review your scan and find out whether an implant is the right choice for your case.`,
      ar: `فقدان سن واحدة أو عدة أسنان يؤثر في المضغ والنطق وتوازن الفك، إذ تميل الأسنان المجاورة نحو الفراغ ويتقلص العظم تدريجياً. يساعدك فهم [زراعة الأسنان](/services/dental-implants) على المقارنة الهادئة بينها وبين الجسور أو أطقم الأسنان.

## مكونات الزرعة السنية

تتكون الزرعة من جذر تيتانيوم يُثبت في عظم الفك، ودعامة تربط الجذر بالتاج، ثم تاج خزفي مخصص يشبه السن الطبيعي في الشكل والوظيفة — على غرار [تيجان الأسنان](/services/dental-crowns). وعلى عكس [جسور الأسنان](/services/dental-bridges)، لا تتطلب الزرعة برد الأسنان السليمة المجاورة.

## التخطيط بالتصوير ثلاثي الأبعاد CBCT

قبل البدء نقيّم اللثة وحجم العظم بدقة عبر [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) لمعرفة عرض العظم وموقع الأعصاب والجيوب الأنفية بالمليمتر. وإذا كان الفقد شاملاً لعدة أسنان نناقش خيارات مثل [زراعة All-on-4](/services/all-on-4-dental-implants) أو [أطقم الأسنان](/services/dentures).

## مراحل العلاج والعناية

تُجرى الزراعة تحت التخدير الموضعي، وتستغرق فترة التئام العظم عادة من ٨ إلى ١٦ أسبوعاً قبل تركيب التاج النهائي بعد مسح رقمي دقيق. ومع التنظيف اليومي وزيارات [تنظيف الأسنان وتلميعها](/services/teeth-scaling-polishing) الدورية، تدوم الزرعة لسنوات طويلة براحة وثبات.`,
    },
    coverImage: "/images/blog/post-2.jpg",
    author: "Dr. Amal Raj A",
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
      en: `Many patients hesitate before booking a cosmetic dental consultation because they do not want an artificial, overly opaque look. Natural teeth are never flat white rectangles — they have subtle translucency along the biting edges, gentle surface texture that catches light naturally, slight shade gradation from gumline to tip, and proportions that follow the curve of your lower lip. At Zaytoon Dental Clinic And Orthodontic Center, [smile designing](/services/smile-designing) starts by studying your face, speech, and bite first, rather than simply picking the brightest shade on a chart.

## Starting with healthy gums and enamel

A lasting cosmetic result depends on healthy foundations underneath. Before placing any ceramic or composite work, we complete a full [dental exam](/services/dental-exam) to check for decay, worn enamel, hidden gum inflammation, or night-time clenching habits. Placing veneers over bleeding gums or an unbalanced bite invites sensitivity and early chipping.

Sometimes small preparatory steps remove the need for aggressive tooth preparation altogether. Thorough cleaning, calming uneven gum contours with gentle [gum contouring](/services/gum-contouring), or moving crowded front teeth into cleaner alignment with [clear aligners](/services/clear-aligners) first means any cosmetic enhancement afterward stays far more conservative and preserves your natural enamel.

## Choosing the most conservative option

Different concerns call for different levels of treatment, and we walk through the least invasive path that still achieves what you want to see in the mirror:

- **Colour alone:** if tooth shape, spacing, and alignment are already balanced, in-clinic or custom tray [teeth whitening](/services/teeth-whitening) can lift deep stains and brighten your natural enamel without altering tooth structure at all. Existing fillings or crowns do not whiten, so we always check whether any front-tooth restorations need matching afterward.
- **Small chips, worn edges, or narrow gaps:** conservative [tooth bonding](/services/tooth-bonding) layers tooth-coloured composite directly onto enamel, often in a single visit with little or no drilling. It blends seamlessly when sculpted with care and can be refreshed or polished years later.
- **Shape, surface wear, and deeper discolouration:** handcrafted [porcelain veneers](/services/porcelain-veneers) or comprehensive [Hollywood smile](/services/hollywood-smile) planning allow precise control over contour, edge translucency, and bite harmony. When a tooth has already lost substantial structure from old fillings or trauma, a full-coverage ceramic [dental crown](/services/dental-crowns) may protect it better than a thin veneer.

## Previewing the smile before anything permanent

Uncertainty is the main reason people put off smile work. Using [digital smile design](/technology/digital-smile-design) alongside a 3D intraoral scan, we take facial and dental photographs and build a proportion plan around your lip line, midlines, and facial symmetry. Where veneers or multi-tooth smile cases are planned, you can preview the proportions on screen and review a trial mock-up before any final ceramics are crafted.

This trial stage lets you see length, shape, and brightness in real light and request subtle adjustments — slightly softer corners, a touch more natural texture, or a warmer shade — so the finished smile still feels unmistakably like yours.

## Natural shade choices that age well

Very chalky, uniform shades often draw attention for the wrong reasons and look out of place against skin tone and eye sclera. Most patients who ask for a fresh, bright smile feel happiest with a clean natural shade that brightens the face without looking painted on. We check shades in natural daylight rather than under harsh operatory lamps alone, and discuss how translucency at the biting edge keeps teeth looking lifelike in conversation and photographs.

## How long smile design usually takes

Timelines depend entirely on which steps are involved. Simple whitening or single-visit composite bonding can often be completed in one or two appointments. Where porcelain veneers or full smile cases are planned, expect one visit for photos, scans, and digital planning, a second appointment to preview the trial mock-up and prepare minimal enamel if needed, and a third visit roughly one to two weeks later to bond the finished ceramics once you are happy with the shape and shade in real light.

## Keeping the result comfortable for years

Cosmetic dentistry works best when everyday maintenance feels straightforward. Brush twice daily with a non-abrasive toothpaste, floss gently along veneer and bonding margins, and attend regular check-ups and gentle polishing so stains do not settle around margins. If you clench or grind while sleeping, even strong ceramics or composite bonding can chip under repeated night-time force — in those cases, a custom protective [night guard](/services/night-guards) made from your 3D scan keeps both your natural teeth and your restorations safe.

If you are thinking about refreshing your smile in Al Amerat or Muscat, book a consultation at our clinic on Al Amerat - Al Ghubra Road. We will examine your teeth and gums, review your digital photos and 3D scan, compare conservative options such as whitening, composite bonding, and veneers honestly, and show you what is realistic for your bite and facial balance before you commit to treatment.`,
      ar: `يتردد الكثيرون قبل استشارة تجميل الأسنان خوفاً من المظهر المصطنع شديد البياض. الأسنان الطبيعية تتميز بشفافية لطيفة عند الحواف ونسب متناغمة مع خط الشفاه. في مركز زيتون، يبدأ [تصميم الابتسامة](/services/smile-designing) بدراسة ملامح الوجه والعضة أولاً لا باختيار أفتح درجة لون.

## الأساس السليم قبل التجميل

نفحص اللثة والمينا وعادات الجز على الأسنان قبل أي إجراء تجميلي. وأحياناً يكفي [تحديد اللثة](/services/gum-contouring) أو تقويم بسيط بـ[التقويم الشفاف](/services/clear-aligners) لتجنب برد الأسنان السليمة.

## اختيار الحل الأقل تدخلاً

- **تغيير اللون فقط:** يكفي [تبييض الأسنان](/services/teeth-whitening) دون أي تعديل في بنية السن.
- **كسور بسيطة أو فراغات صغيرة:** يعالجها [الترميم التجميلي](/services/tooth-bonding) في زيارة واحدة غالباً.
- **تعديل الشكل والتصبغات العميقة:** تمنح [قشور البورسلين](/services/porcelain-veneers) أو [ابتسامة هوليوود](/services/hollywood-smile) تحكماً دقيقاً في الشكل والشفافية.

## معاينة النتيجة وحمايتها

عبر [تصميم الابتسامة الرقمي](/technology/digital-smile-design) نعاين التناسب قبل التنفيذ النهائي، ونوصي عند وجود صرير ليلي بارتداء [واقي الأسنان الليلي](/services/night-guards) لحماية النتيجة. احجز استشارة في العامرات لمناقشة الأنسب لابتسامتك.`,
    },
    coverImage: "/images/gallery/smile-1.jpg",
    author: "Dr. Ashil M. Moithu",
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
