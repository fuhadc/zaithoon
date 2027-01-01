/**
 * Hand-written SEO copy for every public page: <title>, meta description,
 * H1 and the opening line under the H1, in English and Arabic.
 *
 * The homepage owns "dental clinic" and /doctors owns "dentist". Other static pages and
 * blog guides use their own words, so they don't compete with those pages.
 * Service titles follow: "Best [Service] in Al Amerat, Muscat: [sub-services] | Zaytoon Dental"
 * Arabic titles: "أفضل [الخدمة] في العامرات، مسقط | مركز زيتون لطب الأسنان والتقويم"
 * H1: "[Service] in Al Amerat, Muscat" / "[الخدمة] في العامرات، مسقط"
 *
 * Meta descriptions are written by hand (140 to 160 characters in English).
 * Never truncate them in code.
 */

export type Bi = { en: string; ar: string };

export type PageSeo = {
  title: Bi;
  description: Bi;
  h1: Bi;
  /** First sentence of the page body: what the page offers, and where. */
  intro: Bi;
  /** Short display name (services and technology), used for link text. */
  name?: Bi;
};

const AR_BRAND = "مركز زيتون لطب الأسنان والتقويم";

function arTitle(name: string) {
  return `أفضل ${name} في العامرات، مسقط | ${AR_BRAND}`;
}

/* ------------------------------------------------------------------ */
/* Static pages                                                        */
/* ------------------------------------------------------------------ */

export const STATIC_SEO: Record<
  "home" | "about" | "services" | "technology" | "doctors" | "gallery" | "blog" | "contact" | "book",
  PageSeo
> = {
  home: {
    title: {
      en: "Best Dental Clinic & Orthodontics in Al Amerat, Muscat: Braces, Clear Aligners, Implants & Smile Design | Zaytoon Dental",
      ar: `أفضل عيادة أسنان وتقويم في العامرات، مسقط | ${AR_BRAND}`,
    },
    description: {
      en: "Dental clinic in Al Amerat, Muscat for braces, clear aligners, implants and smile design. Every case is planned with 3D scans. Book your visit today.",
      ar: "تقويم الأسنان والتقويم الشفاف والزراعة وتصميم الابتسامة في العامرات، مسقط. نخطط لكل حالة بالتصوير ثلاثي الأبعاد في مركز زيتون. احجز استشارتك اليوم.",
    },
    h1: {
      en: "Dental Clinic & Orthodontics in Al Amerat, Muscat",
      ar: "عيادة أسنان وتقويم في العامرات، مسقط",
    },
    intro: {
      en: "Braces, implants and smile design in Al Amerat, Muscat. We put the plan and the price on the table before we touch a thing.",
      ar: "تقويم الأسنان والزراعة وتصميم الابتسامة في العامرات، مسقط. نضع الخطة والسعر أمامك بوضوح قبل أن نلمس أي سن.",
    },
  },
  about: {
    title: {
      en: "About Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat: Our Team, Clinic & Approach",
      ar: `من نحن: أطباؤنا وعيادتنا في العامرات، مسقط | ${AR_BRAND}`,
    },
    description: {
      en: "Meet Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat: our dentists, our orthodontist and how we plan care. Visit us on Al Ghubra Road.",
      ar: "تعرّف على مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط: أطباؤنا وأخصائي التقويم لدينا وطريقتنا في التخطيط للعلاج. زورونا على طريق العامرات الغبرة.",
    },
    h1: { en: "About Our Dental Clinic in Al Amerat, Muscat", ar: "عن عيادتنا في العامرات، مسقط" },
    intro: {
      en: "Zaytoon Dental Clinic And Orthodontic Center is a dental and orthodontic clinic on Al Amerat - Al Ghubra Road in Muscat, caring for children, teens and adults.",
      ar: "مركز زيتون لطب الأسنان والتقويم عيادة أسنان وتقويم على طريق العامرات الغبرة في مسقط، نرعى الأطفال والمراهقين والبالغين.",
    },
  },
  services: {
    title: {
      en: "Best Dental Services in Al Amerat, Muscat: Braces, Implants, Veneers & Whitening | Zaytoon Dental",
      ar: arTitle("خدمات طب الأسنان"),
    },
    description: {
      en: "All 30 dental treatments at Zaytoon in Al Amerat, Muscat, from check-ups and fillings to braces, implants and veneers. Find yours and book a visit.",
      ar: "جميع علاجات الأسنان في مركز زيتون في العامرات، مسقط، من الفحص والحشوات إلى التقويم والزراعة والقشور. اختر علاجك واحجز زيارتك.",
    },
    h1: { en: "Dental Services in Al Amerat, Muscat", ar: "خدمات طب الأسنان في العامرات، مسقط" },
    intro: {
      en: "Here are all the treatments we offer at our clinic in Al Amerat, Muscat, from routine check-ups to orthodontics, implants and cosmetic work.",
      ar: "هذه جميع العلاجات التي نقدمها في عيادتنا في العامرات، مسقط، من الفحوصات الدورية إلى التقويم والزراعة والعلاجات التجميلية.",
    },
  },
  technology: {
    title: {
      en: "Best Dental Technology in Al Amerat, Muscat: CBCT 3D Imaging, 3D Scanner & Laser | Zaytoon Dental",
      ar: arTitle("تقنيات طب الأسنان"),
    },
    description: {
      en: "See the dental technology at Zaytoon in Al Amerat, Muscat: CBCT 3D imaging, intraoral scanning, digital X-rays, laser and an in-house 3D printing lab.",
      ar: "تعرّف على تقنيات مركز زيتون في العامرات، مسقط: التصوير ثلاثي الأبعاد CBCT، والماسح الفموي، والأشعة الرقمية، والليزر، ومختبر الطباعة ثلاثية الأبعاد.",
    },
    h1: { en: "Dental Technology in Al Amerat, Muscat", ar: "تقنيات طب الأسنان في العامرات، مسقط" },
    intro: {
      en: "These are the tools we use at our clinic in Al Amerat, Muscat, to diagnose, plan and carry out your treatment.",
      ar: "هذه هي الأدوات التي نستخدمها في عيادتنا في العامرات، مسقط، للتشخيص والتخطيط وتنفيذ علاجك.",
    },
  },
  doctors: {
    title: {
      en: "Best Dentist in Al Amerat, Muscat: Meet Our Dentists & Orthodontist | Zaytoon Dental",
      ar: arTitle("أطباء أسنان وأخصائي تقويم"),
    },
    description: {
      en: "Meet the dentists at Zaytoon in Al Amerat, Muscat: orthodontist Dr. Nishad Methar and our general dentists. See who treats what, then book a visit.",
      ar: "تعرّف على أطباء مركز زيتون في العامرات، مسقط: أخصائي التقويم د. نشاد ميثار وأطباء الأسنان العامون لدينا. اعرف من يعالج ماذا، ثم احجز زيارتك.",
    },
    h1: { en: "Our Dentists in Al Amerat, Muscat", ar: "أطباؤنا في العامرات، مسقط" },
    intro: {
      en: "Meet the dentists and orthodontist who treat patients at our clinic in Al Amerat, Muscat.",
      ar: "تعرّف على أطباء الأسنان وأخصائي التقويم الذين يعالجون المرضى في عيادتنا في العامرات، مسقط.",
    },
  },
  gallery: {
    title: {
      en: "Zaytoon Dental Gallery in Al Amerat, Muscat: Clinic Photos & Smile Results",
      ar: `صور العيادة ونتائج الابتسامة في العامرات، مسقط | ${AR_BRAND}`,
    },
    description: {
      en: "Look inside Zaytoon Dental in Al Amerat, Muscat: our treatment rooms, our equipment and real patient results. Like what you see? Book a consultation.",
      ar: "ألقِ نظرة داخل مركز زيتون في العامرات، مسقط: غرف العلاج والأجهزة ونتائج حقيقية لمرضانا. أعجبك ما رأيت؟ احجز استشارتك.",
    },
    h1: { en: "Our Clinic in Al Amerat, Muscat", ar: "عيادتنا في العامرات، مسقط" },
    intro: {
      en: "Take a look inside our dental and orthodontic clinic in Al Amerat, Muscat, before your first visit.",
      ar: "ألقِ نظرة داخل عيادة الأسنان والتقويم لدينا في العامرات، مسقط، قبل زيارتك الأولى.",
    },
  },
  blog: {
    title: {
      en: "Best Dental Advice in Al Amerat, Muscat: Braces, Implants & Smile Guides | Zaytoon Dental",
      ar: arTitle("نصائح طب الأسنان"),
    },
    description: {
      en: "Plain guides on braces, aligners, implants and smile design from the Zaytoon Dental team in Al Amerat, Muscat. Read before your next appointment.",
      ar: "أدلة واضحة عن التقويم والتقويم الشفاف والزراعة وتصميم الابتسامة من فريق مركز زيتون في العامرات، مسقط. اقرأها قبل موعدك القادم.",
    },
    h1: { en: "Dental Advice from Al Amerat, Muscat", ar: "نصائح الأسنان من العامرات، مسقط" },
    intro: {
      en: "Guides and answers on common treatments, written by the team at Zaytoon Dental in Al Amerat, Muscat.",
      ar: "أدلة وإجابات عن العلاجات الشائعة، يكتبها فريق مركز زيتون لطب الأسنان في العامرات، مسقط.",
    },
  },
  contact: {
    title: {
      en: "Contact Zaytoon Dental in Al Amerat, Muscat: Address, Phone, Hours & Map",
      ar: `تواصل معنا في العامرات، مسقط: العنوان والهاتف وساعات العمل | ${AR_BRAND}`,
    },
    description: {
      en: "Find Zaytoon Dental on Al Amerat - Al Ghubra Road, Muscat. Call +968 9280 0161. Open Sat to Thu, 9:00 to 13:00 and 16:30 to 21:00. Friday closed.",
      ar: "تجدنا على طريق العامرات الغبرة، مسقط. اتصل على ‎+968 9280 0161‎. نعمل من السبت إلى الخميس، ٩:٠٠ إلى ١٣:٠٠ و١٦:٣٠ إلى ٢١:٠٠. الجمعة مغلق.",
    },
    h1: { en: "Contact Our Clinic in Al Amerat, Muscat", ar: "تواصل مع عيادتنا في العامرات، مسقط" },
    intro: {
      en: "Call, message or visit Zaytoon Dental Clinic And Orthodontic Center on Al Amerat - Al Ghubra Road, Muscat.",
      ar: "اتصل بمركز زيتون لطب الأسنان والتقويم أو راسله أو زره على طريق العامرات الغبرة، مسقط.",
    },
  },
  book: {
    title: {
      en: "Book a Dental Appointment in Al Amerat, Muscat: Check-up, Braces or Implant Consultation | Zaytoon Dental",
      ar: `احجز موعد أسنان في العامرات، مسقط: فحص أو تقويم أو زراعة | ${AR_BRAND}`,
    },
    description: {
      en: "Book a dental or orthodontic visit at Zaytoon in Al Amerat, Muscat. Pick your treatment and time online, or call +968 9280 0161 and we'll confirm.",
      ar: "احجز زيارة أسنان أو تقويم في مركز زيتون في العامرات، مسقط. اختر العلاج والوقت عبر الإنترنت، أو اتصل على ‎+968 9280 0161‎ وسنؤكد موعدك.",
    },
    h1: { en: "Book an Appointment in Al Amerat, Muscat", ar: "احجز موعدك في العامرات، مسقط" },
    intro: {
      en: "Book a check-up, treatment or consultation at our clinic in Al Amerat, Muscat, and we'll confirm your time.",
      ar: "احجز فحصاً أو علاجاً أو استشارة في عيادتنا في العامرات، مسقط، وسنؤكد لك الموعد.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

type ServiceSeoInput = {
  /** Display name used in the H1 */
  name: Bi;
  /** "2 to 4 sub-services" part of the English title */
  subs: string;
  description: Bi;
  intro: Bi;
  /** Full override of the English title (used where the brief gives one) */
  titleEn?: string;
};

function service(s: ServiceSeoInput): PageSeo {
  return {
    title: {
      en: s.titleEn ?? `Best ${s.name.en} in Al Amerat, Muscat: ${s.subs} | Zaytoon Dental`,
      ar: arTitle(s.name.ar),
    },
    description: s.description,
    h1: { en: `${s.name.en} in Al Amerat, Muscat`, ar: `${s.name.ar} في العامرات، مسقط` },
    intro: s.intro,
    name: s.name,
  };
}

export const SERVICE_SEO: Record<string, PageSeo> = {
  orthodontics: service({
    name: { en: "Orthodontics", ar: "تقويم الأسنان" },
    subs: "",
    titleEn:
      "Best Orthodontist in Al Amerat, Muscat: Braces & Clear Aligners for Kids, Teens & Adults | Zaytoon Dental",
    description: {
      en: "Braces and clear aligners in Al Amerat, Muscat for children, teens and adults, planned by orthodontist Dr. Nishad Methar at Zaytoon Dental. Book a consultation.",
      ar: "تقويم ثابت وتقويم شفاف في العامرات، مسقط للأطفال والمراهقين والبالغين، يخطط له أخصائي التقويم د. نشاد ميثار في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We offer braces and clear aligners for children, teens and adults at our orthodontic clinic in Al Amerat, Muscat.",
      ar: "نقدم التقويم الثابت والتقويم الشفاف للأطفال والمراهقين والبالغين في عيادة التقويم لدينا في العامرات، مسقط.",
    },
  }),
  "dental-implants": service({
    name: { en: "Dental Implants", ar: "زراعة الأسنان" },
    subs: "",
    titleEn: "Best Dental Implants in Al Amerat, Muscat | Zaytoon Dental Clinic And Orthodontic Center",
    description: {
      en: "Replace missing teeth with dental implants in Al Amerat, Muscat. Every implant at Zaytoon is planned on a 3D CBCT scan first. Book your implant consultation.",
      ar: "عوّض أسنانك المفقودة بزراعة الأسنان في العامرات، مسقط. نخطط لكل زرعة في مركز زيتون على تصوير CBCT ثلاثي الأبعاد أولاً. احجز استشارة الزراعة.",
    },
    intro: {
      en: "We replace missing teeth with dental implants, planned on a 3D scan, at our clinic in Al Amerat, Muscat.",
      ar: "نعوّض الأسنان المفقودة بزراعة الأسنان المخطط لها بالتصوير ثلاثي الأبعاد في عيادتنا في العامرات، مسقط.",
    },
  }),
  "clear-aligners": service({
    name: { en: "Clear Aligners", ar: "التقويم الشفاف" },
    subs: "Invisalign-Style Aligners for Teens & Adults",
    description: {
      en: "Straighten your teeth with clear aligners in Al Amerat, Muscat. Planned by orthodontist Dr. Nishad Methar from a 3D scan. See your plan before you start.",
      ar: "عدّل أسنانك بالتقويم الشفاف في العامرات، مسقط. يخطط له أخصائي التقويم د. نشاد ميثار من مسح ثلاثي الأبعاد، وترى خطتك قبل أن تبدأ.",
    },
    intro: {
      en: "We straighten teeth with clear aligners for teens and adults at our orthodontic clinic in Al Amerat, Muscat.",
      ar: "نعدّل الأسنان بالتقويم الشفاف للمراهقين والبالغين في عيادة التقويم لدينا في العامرات، مسقط.",
    },
  }),
  "smile-designing": service({
    name: { en: "Smile Design", ar: "تصميم الابتسامة" },
    subs: "Veneers, Whitening, Bonding & Gum Shaping",
    description: {
      en: "Plan your new smile in Al Amerat, Muscat. See a digital design and try it in your mouth before any treatment at Zaytoon Dental. Book a smile consultation.",
      ar: "خطط لابتسامتك الجديدة في العامرات، مسقط. شاهد تصميماً رقمياً وجرّبه في فمك قبل أي علاج في مركز زيتون. احجز استشارة تصميم الابتسامة.",
    },
    intro: {
      en: "We design new smiles with veneers, whitening, bonding and gum shaping at our clinic in Al Amerat, Muscat.",
      ar: "نصمم الابتسامات بالقشور والتبييض والترميم التجميلي وتشكيل اللثة في عيادتنا في العامرات، مسقط.",
    },
  }),
  "porcelain-veneers": service({
    name: { en: "Porcelain Veneers", ar: "قشور البورسلين" },
    subs: "Stains, Chips, Gaps & Smile Makeovers",
    description: {
      en: "Porcelain veneers in Al Amerat, Muscat for stains, chips and gaps. Try your new smile as a mock-up first at Zaytoon Dental. Book a veneer consultation.",
      ar: "قشور البورسلين في العامرات، مسقط للتصبغات والكسور والفراغات. جرّب ابتسامتك الجديدة كنموذج أولاً في مركز زيتون. احجز استشارة القشور.",
    },
    intro: {
      en: "We fit porcelain veneers for stained, chipped and uneven teeth at our clinic in Al Amerat, Muscat.",
      ar: "نركّب قشور البورسلين للأسنان المصطبغة والمكسورة وغير المتساوية في عيادتنا في العامرات، مسقط.",
    },
  }),
  "teeth-whitening": service({
    name: { en: "Teeth Whitening", ar: "تبييض الأسنان" },
    subs: "In-Clinic & Take-Home Whitening",
    description: {
      en: "Professional teeth whitening in Al Amerat, Muscat, in the clinic or at home with custom trays. We check your teeth first at Zaytoon Dental. Book today.",
      ar: "تبييض أسنان احترافي في العامرات، مسقط، في العيادة أو في المنزل بقوالب مخصصة. نفحص أسنانك أولاً في مركز زيتون. احجز اليوم.",
    },
    intro: {
      en: "We offer in-clinic and take-home teeth whitening, supervised by a dentist, at our clinic in Al Amerat, Muscat.",
      ar: "نقدم تبييض الأسنان في العيادة وفي المنزل تحت إشراف طبيب الأسنان في عيادتنا في العامرات، مسقط.",
    },
  }),
  "root-canal-treatment": service({
    name: { en: "Root Canal Treatment", ar: "علاج العصب" },
    subs: "Toothache Relief, Infection & Re-treatment",
    description: {
      en: "Root canal treatment in Al Amerat, Muscat to save an infected tooth and stop the pain. Done under local anaesthetic at Zaytoon Dental. Book an appointment.",
      ar: "علاج العصب في العامرات، مسقط لإنقاذ السن المصابة وإيقاف الألم. يتم تحت التخدير الموضعي في مركز زيتون. احجز موعدك.",
    },
    intro: {
      en: "We save infected and painful teeth with root canal treatment at our clinic in Al Amerat, Muscat.",
      ar: "ننقذ الأسنان المصابة والمؤلمة بعلاج العصب في عيادتنا في العامرات، مسقط.",
    },
  }),
  "dental-crowns": service({
    name: { en: "Dental Crowns", ar: "تيجان الأسنان" },
    subs: "Zirconia, Porcelain & Implant Crowns",
    description: {
      en: "Dental crowns in Al Amerat, Muscat for cracked, weak or heavily filled teeth. Made from a digital scan to match your smile at Zaytoon Dental. Book today.",
      ar: "تيجان الأسنان في العامرات، مسقط للأسنان المشروخة أو الضعيفة أو كثيرة الحشوات. تُصنع من مسح رقمي لتطابق ابتسامتك في مركز زيتون. احجز اليوم.",
    },
    intro: {
      en: "We restore cracked, weak and heavily filled teeth with dental crowns at our clinic in Al Amerat, Muscat.",
      ar: "نرمم الأسنان المشروخة والضعيفة وكثيرة الحشوات بالتيجان في عيادتنا في العامرات، مسقط.",
    },
  }),
  "hollywood-smile": service({
    name: { en: "Hollywood Smile", ar: "ابتسامة هوليود" },
    subs: "Full Veneers, Crowns & Smile Makeovers",
    description: {
      en: "A Hollywood smile makeover in Al Amerat, Muscat, designed around your face. Try the trial smile in your mouth first at Zaytoon Dental. Book a consultation.",
      ar: "تجديد ابتسامة هوليود في العامرات، مسقط، مصمم حول ملامح وجهك. جرّب الابتسامة التجريبية في فمك أولاً في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We create full smile makeovers with veneers and crowns at our clinic in Al Amerat, Muscat.",
      ar: "ننفذ تجديد الابتسامة الكامل بالقشور والتيجان في عيادتنا في العامرات، مسقط.",
    },
  }),
  "all-on-4-dental-implants": service({
    name: { en: "All-on-4 Dental Implants", ar: "زراعة All-on-4" },
    subs: "Fixed Full-Arch Teeth & Denture Alternatives",
    description: {
      en: "All-on-4 implants in Al Amerat, Muscat: a fixed full arch of teeth on four implants, planned in 3D at Zaytoon Dental. Book a full-arch consultation.",
      ar: "زراعة All-on-4 في العامرات، مسقط: فك كامل ثابت من الأسنان على أربع زرعات، يُخطط له بتقنية ثلاثية الأبعاد في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We replace a full arch of teeth with a fixed bridge on four implants at our clinic in Al Amerat, Muscat.",
      ar: "نعوّض أسنان الفك الكامل بجسر ثابت على أربع زرعات في عيادتنا في العامرات، مسقط.",
    },
  }),
  "wisdom-tooth-removal": service({
    name: { en: "Wisdom Tooth Removal", ar: "خلع ضرس العقل" },
    subs: "Impacted, Painful & Infected Wisdom Teeth",
    description: {
      en: "Wisdom tooth removal in Al Amerat, Muscat for impacted, painful or infected teeth. We check the nerve on X-rays or a 3D scan first at Zaytoon Dental.",
      ar: "خلع ضرس العقل في العامرات، مسقط للأضراس المنطمرة أو المؤلمة أو الملتهبة. نتحقق من موضع العصب بالأشعة أو التصوير ثلاثي الأبعاد أولاً في مركز زيتون.",
    },
    intro: {
      en: "We assess and remove impacted or problem wisdom teeth at our clinic in Al Amerat, Muscat.",
      ar: "نقيّم أضراس العقل المنطمرة أو المسببة للمشكلات ونخلعها في عيادتنا في العامرات، مسقط.",
    },
  }),
  "pediatric-dentistry": service({
    name: { en: "Pediatric Dentistry", ar: "طب أسنان الأطفال" },
    subs: "Check-ups, Fluoride, Sealants & Fillings for Kids",
    description: {
      en: "Gentle dental care for children in Al Amerat, Muscat: check-ups, fluoride, sealants and fillings at Zaytoon Dental. Book your child's first visit.",
      ar: "رعاية أسنان لطيفة للأطفال في العامرات، مسقط: فحوصات وفلورايد وسدادات وحشوات في مركز زيتون. احجز أول زيارة لطفلك.",
    },
    intro: {
      en: "We care for children's teeth, from the first tooth to the teens, at our clinic in Al Amerat, Muscat.",
      ar: "نعتني بأسنان الأطفال، من أول سن حتى سن المراهقة، في عيادتنا في العامرات، مسقط.",
    },
  }),
  "teeth-scaling-polishing": service({
    name: { en: "Teeth Scaling and Polishing", ar: "تنظيف الجير والتلميع" },
    subs: "Tartar Removal, Stain Removal & Gum Care",
    description: {
      en: "Teeth scaling and polishing in Al Amerat, Muscat to remove tartar and stains and keep your gums healthy. Book your professional clean at Zaytoon Dental.",
      ar: "تنظيف الجير والتلميع في العامرات، مسقط لإزالة الجير والتصبغات والحفاظ على صحة اللثة. احجز تنظيفك الاحترافي في مركز زيتون.",
    },
    intro: {
      en: "We remove tartar and surface stains with a professional scale and polish at our clinic in Al Amerat, Muscat.",
      ar: "نزيل الجير والتصبغات السطحية بتنظيف احترافي وتلميع في عيادتنا في العامرات، مسقط.",
    },
  }),
  "gum-disease-treatment": service({
    name: { en: "Gum Disease Treatment", ar: "علاج أمراض اللثة" },
    subs: "Bleeding Gums, Deep Cleaning & Laser Care",
    description: {
      en: "Gum disease treatment in Al Amerat, Muscat for bleeding, swollen or receding gums. We measure, clean and follow up closely at Zaytoon Dental. Book a gum check.",
      ar: "علاج أمراض اللثة في العامرات، مسقط للثة النازفة أو المنتفخة أو المنحسرة. نقيس وننظف ونتابع عن قرب في مركز زيتون. احجز فحص اللثة.",
    },
    intro: {
      en: "We treat bleeding, swollen and receding gums at our clinic in Al Amerat, Muscat.",
      ar: "نعالج اللثة النازفة والمنتفخة والمنحسرة في عيادتنا في العامرات، مسقط.",
    },
  }),
  "emergency-dental-care": service({
    name: { en: "Emergency Dental Care", ar: "علاج الأسنان الطارئ" },
    subs: "Toothache, Broken Teeth & Swelling",
    description: {
      en: "Toothache, a broken tooth or swelling? Call Zaytoon Dental in Al Amerat, Muscat on +968 9280 0161. We often see urgent cases the same day you call.",
      ar: "ألم في الأسنان أو سن مكسورة أو تورم؟ اتصل بمركز زيتون في العامرات، مسقط على ‎+968 9280 0161‎. نستقبل الحالات العاجلة غالباً في اليوم نفسه.",
    },
    intro: {
      en: "We see dental emergencies like toothache, broken teeth and swelling at our clinic in Al Amerat, Muscat.",
      ar: "نستقبل حالات الأسنان الطارئة مثل الألم والأسنان المكسورة والتورم في عيادتنا في العامرات، مسقط.",
    },
  }),
  "metal-braces": service({
    name: { en: "Metal Braces", ar: "التقويم المعدني" },
    subs: "Fixed Braces for Kids, Teens & Adults",
    description: {
      en: "Metal braces in Al Amerat, Muscat for crowding, gaps and bite problems, planned by orthodontist Dr. Nishad Methar at Zaytoon Dental. Book a consultation.",
      ar: "التقويم المعدني في العامرات، مسقط للتزاحم والفراغات ومشكلات العضّة، يخطط له أخصائي التقويم د. نشاد ميثار في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We fit metal braces for children, teens and adults at our orthodontic clinic in Al Amerat, Muscat.",
      ar: "نركّب التقويم المعدني للأطفال والمراهقين والبالغين في عيادة التقويم لدينا في العامرات، مسقط.",
    },
  }),
  "ceramic-braces": service({
    name: { en: "Ceramic Braces", ar: "التقويم الخزفي" },
    subs: "Tooth-Coloured Braces for Teens & Adults",
    description: {
      en: "Tooth-coloured ceramic braces in Al Amerat, Muscat that blend in with your smile, planned by orthodontist Dr. Nishad Methar at Zaytoon Dental. Book now.",
      ar: "تقويم خزفي بلون الأسنان في العامرات، مسقط يندمج مع ابتسامتك، يخطط له أخصائي التقويم د. نشاد ميثار في مركز زيتون. احجز الآن.",
    },
    intro: {
      en: "We fit tooth-coloured ceramic braces for teens and adults at our orthodontic clinic in Al Amerat, Muscat.",
      ar: "نركّب التقويم الخزفي بلون الأسنان للمراهقين والبالغين في عيادة التقويم لدينا في العامرات، مسقط.",
    },
  }),
  "early-orthodontic-treatment": service({
    name: { en: "Early Orthodontic Treatment", ar: "علاج التقويم المبكر" },
    subs: "Orthodontic Checks, Expanders & Space Maintainers for Kids",
    description: {
      en: "Early orthodontic checks and treatment for children aged 7 to 10 in Al Amerat, Muscat, with orthodontist Dr. Nishad Methar. Book your child's check.",
      ar: "فحص وعلاج التقويم المبكر للأطفال من ٧ إلى ١٠ سنوات في العامرات، مسقط، مع أخصائي التقويم د. نشاد ميثار. احجز فحص طفلك.",
    },
    intro: {
      en: "We check children's bites and offer early orthodontic treatment when it helps, at our clinic in Al Amerat, Muscat.",
      ar: "نفحص عضّة الأطفال ونقدم علاج التقويم المبكر عندما يفيد، في عيادتنا في العامرات، مسقط.",
    },
  }),
  retainers: service({
    name: { en: "Retainers", ar: "المثبتات" },
    subs: "Fixed & Clear Retainers, Replacements",
    description: {
      en: "Fixed and clear retainers in Al Amerat, Muscat to keep your teeth straight after braces or aligners. Lost one? Get a replacement at Zaytoon Dental.",
      ar: "مثبتات ثابتة وشفافة في العامرات، مسقط للحفاظ على انتظام أسنانك بعد التقويم. فقدت مثبّتك؟ احصل على بديل في مركز زيتون.",
    },
    intro: {
      en: "We make fixed and clear retainers, including replacements, at our orthodontic clinic in Al Amerat, Muscat.",
      ar: "نصنع المثبتات الثابتة والشفافة، بما فيها البدائل، في عيادة التقويم لدينا في العامرات، مسقط.",
    },
  }),
  "dental-bridges": service({
    name: { en: "Dental Bridges", ar: "جسور الأسنان" },
    subs: "Fixed Tooth Replacement, Bonded & Implant Bridges",
    description: {
      en: "Fill a gap with a fixed dental bridge in Al Amerat, Muscat. Tooth-supported, bonded and implant bridges at Zaytoon Dental. Book a consultation today.",
      ar: "املأ الفراغ بجسر أسنان ثابت في العامرات، مسقط. جسور على الأسنان وملصقة ومحمولة على الزراعة في مركز زيتون. احجز استشارتك اليوم.",
    },
    intro: {
      en: "We replace missing teeth with fixed dental bridges at our clinic in Al Amerat, Muscat.",
      ar: "نعوّض الأسنان المفقودة بالجسور الثابتة في عيادتنا في العامرات، مسقط.",
    },
  }),
  dentures: service({
    name: { en: "Dentures", ar: "أطقم الأسنان" },
    subs: "Full, Partial & Implant-Retained Dentures",
    description: {
      en: "Full, partial and implant-retained dentures in Al Amerat, Muscat, made to fit comfortably and look natural at Zaytoon Dental. Book a denture consultation.",
      ar: "أطقم أسنان كاملة وجزئية ومثبتة على الزراعة في العامرات، مسقط، تُصنع لتلائم فمك براحة وتبدو طبيعية في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We make full, partial and implant-retained dentures at our clinic in Al Amerat, Muscat.",
      ar: "نصنع أطقم الأسنان الكاملة والجزئية والمثبتة على الزراعة في عيادتنا في العامرات، مسقط.",
    },
  }),
  "deep-cleaning": service({
    name: { en: "Deep Cleaning", ar: "التنظيف العميق" },
    subs: "Scaling & Root Planing for Gum Disease",
    description: {
      en: "Deep cleaning (scaling and root planing) in Al Amerat, Muscat to treat gum disease below the gum line, done comfortably at Zaytoon Dental. Book a gum check.",
      ar: "التنظيف العميق (إزالة الجير وتسوية الجذور) في العامرات، مسقط لعلاج أمراض اللثة تحت خطها، براحة في مركز زيتون. احجز فحص اللثة.",
    },
    intro: {
      en: "We treat gum disease with deep cleaning below the gum line at our clinic in Al Amerat, Muscat.",
      ar: "نعالج أمراض اللثة بالتنظيف العميق تحت خط اللثة في عيادتنا في العامرات، مسقط.",
    },
  }),
  "dental-exam": service({
    name: { en: "Dental Check-ups", ar: "فحص الأسنان" },
    subs: "Exams, Digital X-rays & Gum Checks",
    description: {
      en: "Dental check-ups in Al Amerat, Muscat with a full exam, low-dose digital X-rays when needed and clear advice at Zaytoon Dental. Book your check-up today.",
      ar: "فحص الأسنان في العامرات، مسقط: فحص شامل، وأشعة رقمية منخفضة الجرعة عند الحاجة، ونصائح واضحة في مركز زيتون. احجز فحصك اليوم.",
    },
    intro: {
      en: "We offer full dental check-ups for children and adults at our clinic in Al Amerat, Muscat.",
      ar: "نقدم فحوصات الأسنان الشاملة للأطفال والبالغين في عيادتنا في العامرات، مسقط.",
    },
  }),
  "dental-sealants-fluoride": service({
    name: { en: "Dental Sealants and Fluoride", ar: "سدادات الأسنان والفلورايد" },
    subs: "Decay Prevention for Kids & Adults",
    description: {
      en: "Fissure sealants and fluoride varnish in Al Amerat, Muscat: quick, painless decay protection for kids and adults at Zaytoon Dental. Book a check-up.",
      ar: "سدادات الشقوق وطلاء الفلورايد في العامرات، مسقط: حماية سريعة وغير مؤلمة من التسوس للأطفال والبالغين في مركز زيتون. احجز فحصاً.",
    },
    intro: {
      en: "We protect teeth from decay with sealants and fluoride varnish at our clinic in Al Amerat, Muscat.",
      ar: "نحمي الأسنان من التسوس بالسدادات وطلاء الفلورايد في عيادتنا في العامرات، مسقط.",
    },
  }),
  "gum-contouring": service({
    name: { en: "Gum Contouring", ar: "تشكيل اللثة" },
    subs: "Gummy Smile & Uneven Gum Line Correction",
    description: {
      en: "Laser gum contouring in Al Amerat, Muscat for a gummy smile or uneven gum line. See the planned result first at Zaytoon Dental. Book a consultation.",
      ar: "تشكيل اللثة بالليزر في العامرات، مسقط للابتسامة اللثوية أو خط اللثة غير المتساوي. شاهد النتيجة المخطط لها أولاً في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We reshape uneven gum lines and gummy smiles, usually with a dental laser, at our clinic in Al Amerat, Muscat.",
      ar: "نعيد تشكيل خط اللثة غير المتساوي والابتسامة اللثوية، عادةً بالليزر، في عيادتنا في العامرات، مسقط.",
    },
  }),
  "night-guards": service({
    name: { en: "Night Guards", ar: "واقي الأسنان الليلي" },
    subs: "Custom Guards for Grinding & Clenching",
    description: {
      en: "Custom night guards in Al Amerat, Muscat to protect your teeth from grinding and clenching, made from a 3D scan at Zaytoon Dental. Book a check.",
      ar: "واقيات ليلية مخصصة في العامرات، مسقط لحماية أسنانك من الصرير والضغط، تُصنع من مسح ثلاثي الأبعاد في مركز زيتون. احجز فحصاً.",
    },
    intro: {
      en: "We make custom night guards for people who grind or clench their teeth at our clinic in Al Amerat, Muscat.",
      ar: "نصنع واقيات ليلية مخصصة لمن يصرون على أسنانهم أو يضغطون عليها في عيادتنا في العامرات، مسقط.",
    },
  }),
  "tooth-bonding": service({
    name: { en: "Tooth Bonding", ar: "الترميم التجميلي" },
    subs: "Chips, Small Gaps & Tooth Reshaping",
    description: {
      en: "Tooth bonding in Al Amerat, Muscat to fix chips and close small gaps in one visit, often with no drilling, at Zaytoon Dental. Book a consultation.",
      ar: "الترميم التجميلي في العامرات، مسقط لإصلاح الكسور وإغلاق الفراغات الصغيرة في زيارة واحدة، غالباً دون حفر، في مركز زيتون. احجز استشارتك.",
    },
    intro: {
      en: "We repair chips and close small gaps with tooth-coloured bonding at our clinic in Al Amerat, Muscat.",
      ar: "نصلح الكسور ونغلق الفراغات الصغيرة بالترميم بلون الأسنان في عيادتنا في العامرات، مسقط.",
    },
  }),
  "tooth-colored-fillings": service({
    name: { en: "Tooth-Colored Fillings", ar: "الحشوات بلون الأسنان" },
    subs: "Cavities, Chips & Old Filling Replacement",
    description: {
      en: "Tooth-coloured fillings in Al Amerat, Muscat that match your teeth and keep more of your tooth, usually in one visit at Zaytoon Dental. Book a check.",
      ar: "حشوات بلون الأسنان في العامرات، مسقط تطابق أسنانك وتحافظ على جزء أكبر من السن، غالباً في زيارة واحدة في مركز زيتون. احجز فحصاً.",
    },
    intro: {
      en: "We repair cavities with tooth-coloured fillings at our clinic in Al Amerat, Muscat.",
      ar: "نعالج التسوس بالحشوات بلون الأسنان في عيادتنا في العامرات، مسقط.",
    },
  }),
  "tooth-extraction": service({
    name: { en: "Tooth Extraction", ar: "خلع الأسنان" },
    subs: "Simple & Surgical Extractions",
    description: {
      en: "Tooth extraction in Al Amerat, Muscat, only when a tooth can't be saved. Done under local anaesthetic at Zaytoon Dental, with a plan for the gap.",
      ar: "خلع الأسنان في العامرات، مسقط، فقط عندما لا يمكن إنقاذ السن. يتم تحت التخدير الموضعي في مركز زيتون، مع خطة لتعويض الفراغ.",
    },
    intro: {
      en: "We remove teeth that can't be saved, gently and under local anaesthetic, at our clinic in Al Amerat, Muscat.",
      ar: "نخلع الأسنان التي لا يمكن إنقاذها بلطف وتحت التخدير الموضعي في عيادتنا في العامرات، مسقط.",
    },
  }),
  "tooth-sensitivity-treatment": service({
    name: { en: "Tooth Sensitivity Treatment", ar: "علاج حساسية الأسنان" },
    subs: "Cold Sensitivity, Worn Enamel & Exposed Roots",
    description: {
      en: "Sensitive teeth in Al Amerat, Muscat? We find the cause, from worn enamel to gum recession, and treat it gently at Zaytoon Dental. Book a check today.",
      ar: "أسنان حساسة في العامرات، مسقط؟ نحدد السبب، من تآكل المينا إلى انحسار اللثة، ونعالجه بلطف في مركز زيتون. احجز فحصاً اليوم.",
    },
    intro: {
      en: "We find and treat the cause of sensitive teeth at our clinic in Al Amerat, Muscat.",
      ar: "نحدد سبب حساسية الأسنان ونعالجه في عيادتنا في العامرات، مسقط.",
    },
  }),
};

/* ------------------------------------------------------------------ */
/* Technology                                                          */
/* ------------------------------------------------------------------ */

function tech(name: Bi, subs: string, description: Bi, intro: Bi): PageSeo {
  return {
    title: {
      en: `Best ${name.en} in Al Amerat, Muscat: ${subs} | Zaytoon Dental`,
      ar: arTitle(name.ar),
    },
    description,
    h1: { en: `${name.en} in Al Amerat, Muscat`, ar: `${name.ar} في العامرات، مسقط` },
    intro,
    name,
  };
}

export const TECHNOLOGY_SEO: Record<string, PageSeo> = {
  "cbct-3d-imaging": tech(
    { en: "CBCT 3D Dental Imaging", ar: "التصوير ثلاثي الأبعاد CBCT" },
    "Implant Planning, Wisdom Teeth & Root Canals",
    {
      en: "CBCT 3D dental scans in Al Amerat, Muscat for implant planning, wisdom teeth and root canals. Low dose, under a minute, done in-house at Zaytoon Dental.",
      ar: "تصوير CBCT ثلاثي الأبعاد في العامرات، مسقط لتخطيط الزراعة وأضراس العقل وعلاج العصب. جرعة منخفضة وأقل من دقيقة، داخل مركز زيتون.",
    },
    {
      en: "We take CBCT 3D dental scans in-house at our clinic in Al Amerat, Muscat, to plan implants, wisdom tooth removal and root canals safely.",
      ar: "نجري تصوير CBCT ثلاثي الأبعاد داخل عيادتنا في العامرات، مسقط، للتخطيط الآمن للزراعة وخلع أضراس العقل وعلاج العصب.",
    }
  ),
  "intraoral-3d-scanner": tech(
    { en: "Intraoral 3D Scanner", ar: "الماسح الفموي ثلاثي الأبعاد" },
    "Digital Impressions for Aligners, Crowns & Veneers",
    {
      en: "No more impression trays. Our intraoral 3D scanner in Al Amerat, Muscat takes digital impressions in minutes for aligners, crowns and guards at Zaytoon.",
      ar: "لا مزيد من قوالب الطبعات. يأخذ الماسح الفموي لدينا في العامرات، مسقط طبعات رقمية في دقائق للتقويم الشفاف والتيجان والواقيات في مركز زيتون.",
    },
    {
      en: "We take digital impressions with an intraoral 3D scanner at our clinic in Al Amerat, Muscat, so you skip the impression trays.",
      ar: "نأخذ الطبعات الرقمية بالماسح الفموي ثلاثي الأبعاد في عيادتنا في العامرات، مسقط، فلا تحتاج إلى قوالب الطبعات.",
    }
  ),
  "digital-x-rays": tech(
    { en: "Digital Dental X-rays", ar: "الأشعة الرقمية" },
    "Low-Dose Check-up, Root & Bone Imaging",
    {
      en: "Low-dose digital dental X-rays in Al Amerat, Muscat, on screen in seconds so we can explain them at your visit. Taken only when needed at Zaytoon Dental.",
      ar: "أشعة أسنان رقمية منخفضة الجرعة في العامرات، مسقط، تظهر على الشاشة خلال ثوانٍ لنشرحها لك في زيارتك. لا نلتقطها إلا عند الحاجة في مركز زيتون.",
    },
    {
      en: "We use low-dose digital X-rays at our clinic in Al Amerat, Muscat, to see decay, roots and bone that can't be seen in the mirror.",
      ar: "نستخدم الأشعة الرقمية منخفضة الجرعة في عيادتنا في العامرات، مسقط، لرؤية التسوس والجذور والعظم التي لا تظهر في المرآة.",
    }
  ),
  "laser-dentistry": tech(
    { en: "Laser Dentistry", ar: "طب الأسنان بالليزر" },
    "Gum Contouring, Gum Disease & Soft Tissue Care",
    {
      en: "Laser dentistry in Al Amerat, Muscat for gum contouring, gum disease and soft tissue care, with less bleeding and often quicker healing at Zaytoon Dental.",
      ar: "طب الأسنان بالليزر في العامرات، مسقط لتشكيل اللثة وعلاج أمراضها والأنسجة الرخوة، بنزيف أقل وشفاء أسرع غالباً في مركز زيتون.",
    },
    {
      en: "We use a dental laser for gum and soft tissue treatment at our clinic in Al Amerat, Muscat.",
      ar: "نستخدم ليزر الأسنان لعلاج اللثة والأنسجة الرخوة في عيادتنا في العامرات، مسقط.",
    }
  ),
  "3d-printing-lab": tech(
    { en: "In-House 3D Dental Printing", ar: "مختبر الطباعة ثلاثية الأبعاد" },
    "Surgical Guides, Retainers, Guards & Temporaries",
    {
      en: "Our in-house 3D printing lab in Al Amerat, Muscat makes surgical guides, retainers, night guards and temporaries from your scan. Faster and checked by us.",
      ar: "يصنع مختبر الطباعة ثلاثية الأبعاد لدينا في العامرات، مسقط الأدلة الجراحية والمثبتات والواقيات والتركيبات المؤقتة من مسحك، بسرعة وتحت إشرافنا.",
    },
    {
      en: "We 3D print surgical guides, retainers, night guards and temporary crowns in-house at our clinic in Al Amerat, Muscat.",
      ar: "نطبع الأدلة الجراحية والمثبتات والواقيات الليلية والتيجان المؤقتة بتقنية ثلاثية الأبعاد داخل عيادتنا في العامرات، مسقط.",
    }
  ),
  "digital-smile-design": tech(
    { en: "Digital Smile Design", ar: "تصميم الابتسامة الرقمي" },
    "Preview Veneers, Smile Makeovers & Aligners",
    {
      en: "See your new smile before treatment. Digital smile design in Al Amerat, Muscat uses photos, video and a 3D scan, then a trial smile you wear at Zaytoon.",
      ar: "شاهد ابتسامتك الجديدة قبل العلاج. يستخدم تصميم الابتسامة الرقمي في العامرات، مسقط الصور والفيديو والمسح ثلاثي الأبعاد، ثم ابتسامة تجريبية ترتديها.",
    },
    {
      en: "We design your new smile digitally and let you try it in your mouth first, at our clinic in Al Amerat, Muscat.",
      ar: "نصمم ابتسامتك الجديدة رقمياً ونتيح لك تجربتها في فمك أولاً، في عيادتنا في العامرات، مسقط.",
    }
  ),
};

/* ------------------------------------------------------------------ */
/* Doctors (real Zaytoon doctors only, keyed by clean slug)             */
/* ------------------------------------------------------------------ */

export const DOCTOR_SEO: Record<string, PageSeo> = {
  "dr-nishad-methar": {
    title: {
      en: "Best Orthodontist in Al Amerat, Muscat: Dr. Nishad Methar, Braces & Clear Aligners | Zaytoon Dental",
      ar: `أفضل أخصائي تقويم في العامرات، مسقط: د. نشاد ميثار | ${AR_BRAND}`,
    },
    description: {
      en: "Dr. Nishad Methar is the orthodontist at Zaytoon Dental in Al Amerat, Muscat, treating children, teens and adults with braces and clear aligners.",
      ar: "د. نشاد ميثار أخصائي التقويم في مركز زيتون في العامرات، مسقط، يعالج الأطفال والمراهقين والبالغين بالتقويم الثابت والتقويم الشفاف.",
    },
    h1: {
      en: "Dr. Nishad Methar, Orthodontist in Al Amerat, Muscat",
      ar: "د. نشاد ميثار، أخصائي التقويم في العامرات، مسقط",
    },
    intro: {
      en: "Dr. Nishad Methar is the orthodontist at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat.",
      ar: "د. نشاد ميثار أخصائي التقويم في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط.",
    },
  },
  "dr-amal-raj-a": {
    title: {
      en: "Best General Dentist in Al Amerat, Muscat: Dr. Amal Raj A, BDS | Zaytoon Dental",
      ar: `أفضل طبيب أسنان عام في العامرات، مسقط: د. أمل راج | ${AR_BRAND}`,
    },
    description: {
      en: "Dr. Amal Raj A (BDS) is a general dentist at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. Book a check-up or treatment with our team.",
      ar: "د. أمل راج (بكالوريوس طب الأسنان) طبيب أسنان عام في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. احجز فحصاً أو علاجاً مع فريقنا.",
    },
    h1: {
      en: "Dr. Amal Raj A, General Dentist in Al Amerat, Muscat",
      ar: "د. أمل راج، طبيب أسنان عام في العامرات، مسقط",
    },
    intro: {
      en: "Dr. Amal Raj A is a general dentist (BDS) at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat.",
      ar: "د. أمل راج طبيب أسنان عام (بكالوريوس طب الأسنان) في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط.",
    },
  },
  "ashil-m-moithu": {
    title: {
      en: "Best General Dentist in Al Amerat, Muscat: Ashil M Moithu | Zaytoon Dental",
      ar: `أفضل طبيب أسنان عام في العامرات، مسقط: أشيل م. مويثو | ${AR_BRAND}`,
    },
    description: {
      en: "Ashil M Moithu is a general dentist at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. Book a check-up or treatment with our team today.",
      ar: "أشيل م. مويثو طبيب أسنان عام في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. احجز فحصاً أو علاجاً مع فريقنا اليوم.",
    },
    h1: {
      en: "Ashil M Moithu, General Dentist in Al Amerat, Muscat",
      ar: "أشيل م. مويثو، طبيب أسنان عام في العامرات، مسقط",
    },
    intro: {
      en: "Ashil M Moithu is a general dentist at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat.",
      ar: "أشيل م. مويثو طبيب أسنان عام في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Blog posts                                                          */
/* ------------------------------------------------------------------ */

export const BLOG_SEO: Record<string, PageSeo> = {
  "invisible-orthodontics-guide": {
    title: {
      en: "Clear Aligners Guide: How They Work, Who They Suit & How Long They Take | Zaytoon Dental, Muscat",
      ar: `دليل التقويم الشفاف: كيف يعمل ولمن يناسب وكم يستغرق | ${AR_BRAND}`,
    },
    description: {
      en: "How clear aligners work, who they suit and how long they take, from the orthodontic team at Zaytoon Dental in Al Amerat, Muscat. Read the full guide.",
      ar: "كيف يعمل التقويم الشفاف، ولمن يناسب، وكم يستغرق، من فريق التقويم في مركز زيتون في العامرات، مسقط. اقرأ الدليل كاملاً.",
    },
    h1: {
      en: "Invisible Orthodontics in Al Amerat, Muscat: A Plain Guide",
      ar: "التقويم الشفاف في العامرات، مسقط: دليل واضح",
    },
    intro: {
      en: "This guide explains clear aligners and other discreet orthodontic options we offer at our clinic in Al Amerat, Muscat.",
      ar: "يشرح هذا الدليل التقويم الشفاف وخيارات التقويم غير الظاهرة الأخرى التي نقدمها في عيادتنا في العامرات، مسقط.",
    },
  },
  "dental-implants-explained": {
    title: {
      en: "Dental Implants Guide: What They Are, Who They Suit & Each Step Explained | Zaytoon Dental, Muscat",
      ar: `دليل زراعة الأسنان: ما هي ولمن تناسب وخطوات العلاج | ${AR_BRAND}`,
    },
    description: {
      en: "What a dental implant is, who it suits and what each step involves, explained by the team at Zaytoon Dental in Al Amerat, Muscat. Read it before you decide.",
      ar: "ما هي زراعة الأسنان، ولمن تناسب، وما الذي تتضمنه كل خطوة، يشرحها فريق مركز زيتون في العامرات، مسقط. اقرأها قبل أن تقرر.",
    },
    h1: {
      en: "Dental Implants in Al Amerat, Muscat, Explained",
      ar: "زراعة الأسنان في العامرات، مسقط، بشرح واضح",
    },
    intro: {
      en: "This guide walks through dental implant treatment as we plan it at our clinic in Al Amerat, Muscat.",
      ar: "يشرح هذا الدليل علاج زراعة الأسنان كما نخطط له في عيادتنا في العامرات، مسقط.",
    },
  },
  "designing-a-natural-smile": {
    title: {
      en: "Smile Design Guide: How We Keep a New Smile Looking Natural | Zaytoon Dental, Muscat",
      ar: `دليل تصميم الابتسامة: كيف نحافظ على مظهر طبيعي | ${AR_BRAND}`,
    },
    description: {
      en: "How we design a new smile that still looks like you, with veneers, whitening or bonding, at Zaytoon Dental in Al Amerat, Muscat. Read the guide here.",
      ar: "كيف نصمم ابتسامة جديدة تبقى شبيهة بك، بالقشور أو التبييض أو الترميم التجميلي، في مركز زيتون في العامرات، مسقط. اقرأ الدليل هنا.",
    },
    h1: {
      en: "Natural Smile Design in Al Amerat, Muscat",
      ar: "تصميم ابتسامة طبيعية في العامرات، مسقط",
    },
    intro: {
      en: "This guide explains how we plan smile makeovers that still look natural at our clinic in Al Amerat, Muscat.",
      ar: "يشرح هذا الدليل كيف نخطط لتجميل الابتسامة بحيث تبقى طبيعية في عيادتنا في العامرات، مسقط.",
    },
  },
};

/** Which service page each blog post supports. */
export const BLOG_SERVICE: Record<string, string> = {
  "invisible-orthodontics-guide": "clear-aligners",
  "dental-implants-explained": "dental-implants",
  "designing-a-natural-smile": "smile-designing",
};

/** Homepage hero H1, split over two lines (second line shown in gold). Same words as STATIC_SEO.home.h1. */
export const HOME_HERO_H1: { en: [string, string]; ar: [string, string] } = {
  en: ["Dental Clinic & Orthodontics", "in Al Amerat, Muscat"],
  ar: ["عيادة أسنان وتقويم", "في العامرات، مسقط"],
};
