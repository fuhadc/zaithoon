import type { Technology } from "@/types";

/**
 * Built-in technology content (used until entries are added in Admin > Technology).
 * Keep to 6 sections max and 5 FAQs max per page.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold.
 */
export const technologies: Technology[] = [
  {
    id: "1",
    slug: "cbct-3d-imaging",
    name: { en: "CBCT 3D Imaging", ar: "التصوير ثلاثي الأبعاد CBCT" },
    shortDescription: {
      en: "A full 3D view of your teeth, jaw and bone in one quick scan.",
      ar: "صورة ثلاثية الأبعاد كاملة لأسنانك وفكك وعظمك في مسح واحد سريع.",
    },
    description: {
      en: "Cone beam CT gives us a 3D view of your teeth, nerves and jaw bone, so implants, orthodontics and surgery are planned with far fewer surprises.",
      ar: "يمنحنا التصوير المقطعي بالحزمة المخروطية صورة ثلاثية الأبعاد لأسنانك وأعصابك وعظم الفك، فنخطط للزراعة والتقويم والجراحة بمفاجآت أقل بكثير.",
    },
    image: "/images/tech/cbct-3d-scanner.jpg",
    featured: true,
    order: 1,
    summary: {
      en: "A CBCT scan is a 3D X-ray of your teeth, jaw and the structures around them. It takes less than a minute, you stay standing or seated the whole time, and it shows us things a normal X-ray can't, like bone width, nerve position and the exact angle of a hidden tooth. We use it when a treatment needs that level of detail, and only then.",
      ar: "مسح CBCT هو أشعة ثلاثية الأبعاد لأسنانك وفكك والأنسجة المحيطة بها. يستغرق أقل من دقيقة وتبقى واقفاً أو جالساً طوال الوقت، ويكشف لنا ما لا تظهره الأشعة العادية، مثل عرض العظم وموقع العصب والزاوية الدقيقة للسن المدفونة. نستخدمه عندما يحتاج العلاج إلى هذا المستوى من التفاصيل فقط.",
    },
    facts: [
      {
        label: { en: "Scan time", ar: "مدة المسح" },
        value: { en: "Under a minute", ar: "أقل من دقيقة" },
      },
      {
        label: { en: "Pain", ar: "الألم" },
        value: { en: "None", ar: "لا يوجد" },
      },
      {
        label: { en: "Used for", ar: "يُستخدم في" },
        value: {
          en: "Implants, orthodontics, wisdom teeth, root canals",
          ar: "الزراعة، التقويم، أضراس العقل، علاج العصب",
        },
      },
      {
        label: { en: "Preparation", ar: "التحضير" },
        value: { en: "Remove metal items", ar: "إزالة القطع المعدنية" },
      },
    ],
    sections: [
      {
        heading: { en: "What is a CBCT scan?", ar: "ما هو مسح CBCT؟" },
        body: {
          en: `CBCT stands for cone beam computed tomography. It's a type of X-ray made for dentistry. While you stand or sit still, the scanner arm turns once around your head and takes a series of images from every angle. Software then builds those images into a 3D model of your teeth, jaws, nerves, sinuses and airway.

That model can be turned, sliced and measured on screen. We can look at a single tooth from the side, check the bone under a missing tooth, or follow the path of a nerve through your jaw. It's the closest thing to seeing inside your mouth without opening anything up.

You might hear it called a "3D dental scan" or "cone beam CT". They all mean the same thing.`,
          ar: `CBCT اختصار للتصوير المقطعي المحوسب بالحزمة المخروطية، وهو نوع من الأشعة مصمم لطب الأسنان. بينما تقف أو تجلس دون حركة، يدور ذراع الجهاز مرة واحدة حول رأسك ويلتقط سلسلة من الصور من كل الزوايا. ثم يحوّل البرنامج هذه الصور إلى نموذج ثلاثي الأبعاد لأسنانك وفكيك وأعصابك وجيوبك الأنفية ومجرى التنفس.

يمكن تدوير هذا النموذج وتقطيعه وقياسه على الشاشة. نستطيع رؤية سن واحدة من الجانب، أو فحص العظم تحت سن مفقودة، أو تتبع مسار العصب داخل الفك. إنه أقرب ما يكون إلى رؤية ما بداخل فمك دون أي تدخل.

قد تسمعه باسم "المسح ثلاثي الأبعاد للأسنان" أو "الأشعة المقطعية المخروطية"، وكلها تعني الشيء نفسه.`,
        },
      },
      {
        heading: { en: "What we use it for", ar: "متى نستخدمه" },
        body: {
          en: `A CBCT scan isn't part of every check-up. We use it when a 2D X-ray can't give us enough information to treat you safely. The most common reasons are:

- **Dental implants:** measuring the height and width of your bone, and finding the nerve and sinus, so each implant goes in the right spot at the right angle.
- **Orthodontics:** seeing where adult teeth are developing, finding impacted teeth, and checking the roots before and during treatment.
- **Wisdom teeth:** showing how close a lower wisdom tooth sits to the nerve, which helps plan a safer removal.
- **Root canal treatment:** finding extra or curved canals and spotting infection or cracks that don't show on a flat X-ray.
- **Jaw and joint problems:** looking at the jaw joints, bone changes and asymmetry.
- **Sinus and airway:** checking the sinuses before upper implants and seeing the airway when it's relevant to treatment.

If a regular X-ray is enough, we'll use that instead.`,
          ar: `مسح CBCT ليس جزءاً من كل فحص دوري. نستخدمه عندما لا تكفي الأشعة ثنائية الأبعاد لعلاجك بأمان. أكثر الأسباب شيوعاً:

- **زراعة الأسنان:** قياس ارتفاع العظم وعرضه وتحديد مكان العصب والجيب الأنفي، لتوضع كل زرعة في المكان والزاوية الصحيحين.
- **التقويم:** رؤية أماكن نمو الأسنان الدائمة، واكتشاف الأسنان المدفونة، وفحص الجذور قبل العلاج وأثناءه.
- **أضراس العقل:** إظهار مدى قرب ضرس العقل السفلي من العصب، مما يساعد على تخطيط خلع أكثر أماناً.
- **علاج العصب:** اكتشاف القنوات الإضافية أو المنحنية، ورصد الالتهاب أو الشقوق التي لا تظهر في الأشعة العادية.
- **مشكلات الفك والمفصل:** فحص مفصل الفك وتغيرات العظم وعدم التناظر.
- **الجيوب الأنفية ومجرى التنفس:** فحص الجيوب الأنفية قبل الزراعة العلوية، ورؤية مجرى التنفس عندما يكون ذلك مهماً للعلاج.

إذا كانت الأشعة العادية كافية فسنستخدمها بدلاً منه.`,
        },
      },
      {
        heading: { en: "How it compares to a regular dental X-ray", ar: "الفرق بينه وبين الأشعة العادية" },
        body: {
          en: `A standard dental X-ray is a flat picture. Everything gets squashed into two dimensions, so structures overlap and it's hard to judge depth. That's fine for spotting decay between teeth or checking a filling, and it's why we still use it every day.

A CBCT scan adds the third dimension. Instead of guessing how thick the bone is or which side of a root the nerve runs, we can measure it. For planning surgery, implants or complex orthodontics, that difference is huge: less guesswork, a more accurate plan, and fewer surprises once treatment starts.

Compared to a medical CT scan at a hospital, a dental CBCT focuses only on your mouth and jaws, so it uses a much lower dose of radiation.`,
          ar: `الأشعة العادية صورة مسطحة، تُضغط فيها كل التفاصيل في بعدين، فتتداخل الأنسجة ويصعب تقدير العمق. هذا كافٍ لاكتشاف التسوس بين الأسنان أو فحص حشوة، ولهذا ما زلنا نستخدمها يومياً.

أما مسح CBCT فيضيف البعد الثالث. بدلاً من تخمين سماكة العظم أو الجهة التي يمر بها العصب من الجذر، نستطيع قياس ذلك. في تخطيط الجراحة والزراعة والتقويم المعقد يصنع هذا فرقاً كبيراً: تخمين أقل، وخطة أدق، ومفاجآت أقل بعد بدء العلاج.

ومقارنة بالأشعة المقطعية الطبية في المستشفى، يركز مسح CBCT على الفم والفكين فقط، لذا يستخدم جرعة إشعاع أقل بكثير.`,
        },
      },
      {
        heading: { en: "What to expect during your scan", ar: "ماذا تتوقع أثناء المسح" },
        body: {
          en: `The whole visit takes a few minutes, and the scan itself is over in under a minute.

- **Before the scan:** we'll ask you to remove earrings, necklaces, glasses, hair clips, removable dentures and anything else metal around your head and neck.
- **Positioning:** you stand or sit in the scanner. We'll gently guide your head into place and you may bite on a small rest to keep still.
- **The scan:** the arm rotates around your head once. You'll hear a soft whirring sound. All you need to do is stay still and breathe normally.
- **Afterwards:** that's it. You can go straight back to your day. There's no recovery time and nothing to wear off.

Your dentist reviews the 3D images and walks you through what they show, usually on screen so you can see it too.`,
          ar: `تستغرق الزيارة بالكامل بضع دقائق، وينتهي المسح نفسه في أقل من دقيقة.

- **قبل المسح:** سنطلب منك إزالة الأقراط والقلائد والنظارات ومشابك الشعر وأطقم الأسنان المتحركة وأي قطع معدنية حول الرأس والرقبة.
- **وضعية الجسم:** تقف أو تجلس داخل الجهاز، ونساعدك بلطف على تثبيت رأسك في المكان الصحيح، وقد تعض على مسند صغير لتبقى ثابتاً.
- **المسح:** يدور الذراع حول رأسك مرة واحدة مع صوت خفيف. كل ما عليك هو البقاء ثابتاً والتنفس بشكل طبيعي.
- **بعد المسح:** انتهى الأمر. يمكنك العودة إلى يومك مباشرة، دون أي فترة تعافٍ.

يراجع طبيبك الصور ثلاثية الأبعاد ويشرح لك ما تظهره، وغالباً على الشاشة لتراها بنفسك.`,
        },
      },
      {
        heading: { en: "Is a CBCT scan safe?", ar: "هل مسح CBCT آمن؟" },
        body: {
          en: `Yes. A dental CBCT scan uses a low dose of radiation, much lower than a hospital CT scan. Like any X-ray, though, we only take one when the information will change your treatment.

We also keep the dose as low as possible by scanning only the area we need. A scan for a single implant covers a much smaller area than a full jaw assessment.

If you're pregnant or think you might be, tell us before your scan. In most cases we'll postpone it or find another way to get the information we need.`,
          ar: `نعم. يستخدم مسح CBCT جرعة إشعاع منخفضة، أقل بكثير من الأشعة المقطعية في المستشفى. ومع ذلك، ومثل أي أشعة، لا نجريه إلا إذا كانت المعلومات ستغيّر خطة علاجك.

كما نبقي الجرعة في أدنى حد ممكن بتصوير المنطقة المطلوبة فقط. فمسح زرعة واحدة يغطي منطقة أصغر بكثير من تقييم الفك كاملاً.

إذا كنتِ حاملاً أو تعتقدين أنكِ قد تكونين حاملاً، فأخبرينا قبل المسح. في معظم الحالات سنؤجله أو نجد طريقة أخرى للحصول على المعلومات التي نحتاجها.`,
        },
      },
      {
        heading: { en: "Why it matters for your treatment", ar: "لماذا يهم ذلك لعلاجك" },
        body: {
          en: `Good treatment starts with seeing clearly. With a 3D scan we can plan an implant down to the millimetre, check that a wisdom tooth can come out without touching the nerve, or see exactly where an impacted tooth is before we move it with braces.

It also helps you. We can show you your own scan, explain what's going on and why we're recommending a certain approach. Most patients find it much easier to make a decision once they've seen it for themselves.

If your treatment needs a CBCT scan, we'll do it here in the clinic, so there's no need to book a separate appointment somewhere else.`,
          ar: `العلاج الجيد يبدأ بالرؤية الواضحة. مع المسح ثلاثي الأبعاد نستطيع تخطيط الزرعة بدقة المليمتر، والتأكد من إمكانية خلع ضرس العقل دون الاقتراب من العصب، ورؤية موقع السن المدفونة بدقة قبل تحريكها بالتقويم.

وهو مفيد لك أيضاً. نستطيع أن نريك المسح الخاص بك ونشرح ما يحدث ولماذا نوصي بطريقة معينة. يجد معظم المرضى أن اتخاذ القرار أسهل بكثير بعد أن يروا الصورة بأنفسهم.

إذا احتاج علاجك إلى مسح CBCT فسنجريه هنا في العيادة، دون الحاجة إلى حجز موعد منفصل في مكان آخر.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "Does a CBCT scan hurt?", ar: "هل مسح CBCT مؤلم؟" },
        answer: {
          en: "No. Nothing touches your teeth apart from a small bite rest, and there are no injections. You just stay still for a few seconds while the scanner turns around you.",
          ar: "لا. لا يلمس أسنانك شيء سوى مسند صغير للعض، ولا توجد أي حقن. كل ما عليك هو البقاء ثابتاً لثوانٍ بينما يدور الجهاز حولك.",
        },
      },
      {
        question: { en: "How long does the scan take?", ar: "كم يستغرق المسح؟" },
        answer: {
          en: "The scan itself takes under a minute. With getting ready and positioned, the whole thing is usually done in a few minutes.",
          ar: "يستغرق المسح نفسه أقل من دقيقة، ومع التحضير وتثبيت الوضعية ينتهي الأمر عادةً في بضع دقائق.",
        },
      },
      {
        question: { en: "How much radiation does it use?", ar: "ما كمية الإشعاع المستخدمة؟" },
        answer: {
          en: "A low dose, and much lower than a medical CT scan. We only scan the area we need and only when the result will help plan your treatment.",
          ar: "جرعة منخفضة، وأقل بكثير من الأشعة المقطعية الطبية. نصوّر المنطقة المطلوبة فقط، ولا نجري المسح إلا إذا كانت نتيجته ستساعد في تخطيط علاجك.",
        },
      },
      {
        question: { en: "Do I need to prepare for my scan?", ar: "هل أحتاج إلى تحضير قبل المسح؟" },
        answer: {
          en: "Not really. Wear something without metal around the neck if you can, and be ready to remove jewellery, glasses, hair clips and removable dentures.",
          ar: "ليس كثيراً. ارتدِ ملابس دون قطع معدنية حول الرقبة إن أمكن، وكن مستعداً لإزالة المجوهرات والنظارات ومشابك الشعر وأطقم الأسنان المتحركة.",
        },
      },
      {
        question: { en: "Can I have a CBCT scan if I'm pregnant?", ar: "هل يمكنني إجراء المسح أثناء الحمل؟" },
        answer: {
          en: "We avoid X-rays during pregnancy unless they're urgent. Let us know if you're pregnant or might be, and we'll plan around it.",
          ar: "نتجنب الأشعة أثناء الحمل إلا في الحالات العاجلة. أخبرينا إن كنتِ حاملاً أو قد تكونين كذلك، وسنخطط وفقاً لذلك.",
        },
      },
    ],
  },
  {
    id: "2",
    slug: "intraoral-3d-scanner",
    name: { en: "Intraoral 3D Scanner", ar: "الماسح الضوئي ثلاثي الأبعاد داخل الفم" },
    shortDescription: {
      en: "Digital impressions without the goopy trays.",
      ar: "طبعات رقمية دون القوالب والمواد المزعجة.",
    },
    description: {
      en: "A small handheld wand captures a detailed 3D model of your teeth in minutes. We use it for aligners, crowns, veneers and night guards, and you can watch the model build on screen as we go.",
      ar: "عصا صغيرة محمولة تلتقط نموذجاً ثلاثي الأبعاد دقيقاً لأسنانك في دقائق. نستخدمها في التقويم الشفاف والتيجان والقشور وواقيات الليل، ويمكنك مشاهدة النموذج يتكوّن على الشاشة أثناء المسح.",
    },
    image: "/images/tech/intraoral-3d-scanner.jpg",
    featured: true,
    order: 2,
    summary: {
      en: "Our intraoral scanner replaces traditional impression trays with a quick digital scan. It's more comfortable, more accurate, and the 3D model goes straight to planning your aligners, crowns or veneers.",
      ar: "يستبدل الماسح الضوئي داخل الفم قوالب الطبعات التقليدية بمسح رقمي سريع. هو أكثر راحة ودقة، ويذهب النموذج ثلاثي الأبعاد مباشرة إلى تخطيط تقويمك الشفاف أو تيجانك أو قشورك.",
    },
    facts: [
      { label: { en: "Scan time", ar: "مدة المسح" }, value: { en: "A few minutes", ar: "بضع دقائق" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Aligners, crowns, veneers, guards", ar: "التقويم الشفاف، التيجان، القشور، الواقيات" } },
    ],
  },
  {
    id: "3",
    slug: "digital-x-rays",
    name: { en: "Digital X-rays", ar: "الأشعة الرقمية" },
    shortDescription: {
      en: "Instant, clear images with a lower dose.",
      ar: "صور فورية وواضحة بجرعة أقل.",
    },
    description: {
      en: "Digital sensors show your X-ray on screen in seconds. We can zoom in, adjust contrast and show you exactly what we're seeing, while using less radiation than older film X-rays.",
      ar: "تعرض المستشعرات الرقمية صورة الأشعة على الشاشة خلال ثوانٍ. نستطيع تكبيرها وضبط وضوحها وأن نريك بالضبط ما نراه، مع إشعاع أقل من أشعة الأفلام القديمة.",
    },
    image: "/images/tech/intraoral-xray.jpg",
    featured: false,
    order: 3,
    summary: {
      en: "Digital X-rays help us find decay, check roots and bone, and keep an eye on fillings and crowns. Results appear instantly on screen, so we can talk you through them in the same visit.",
      ar: "تساعدنا الأشعة الرقمية على اكتشاف التسوس وفحص الجذور والعظم ومتابعة الحشوات والتيجان. تظهر النتائج فوراً على الشاشة، فنشرحها لك في الزيارة نفسها.",
    },
    facts: [
      { label: { en: "Results", ar: "النتائج" }, value: { en: "Instant", ar: "فورية" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Check-ups, decay, roots", ar: "الفحص الدوري، التسوس، الجذور" } },
    ],
  },
  {
    id: "4",
    slug: "laser-dentistry",
    name: { en: "Laser Dentistry", ar: "طب الأسنان بالليزر" },
    shortDescription: {
      en: "Gentler gum treatment with faster healing.",
      ar: "علاج ألطف للثة مع شفاء أسرع.",
    },
    description: {
      en: "Our dental laser lets us reshape gums, treat gum disease and handle minor soft tissue procedures with less bleeding and less discomfort than traditional methods.",
      ar: "يتيح لنا ليزر الأسنان إعادة تشكيل اللثة وعلاج أمراضها وإجراء عمليات الأنسجة الرخوة البسيطة مع نزيف وانزعاج أقل من الطرق التقليدية.",
    },
    image: "/images/tech/laser-surgery-console.jpg",
    featured: false,
    order: 4,
    summary: {
      en: "Lasers give us precise control when working on gums and soft tissue. Most patients notice less bleeding, less swelling and a quicker recovery.",
      ar: "يمنحنا الليزر تحكماً دقيقاً عند العمل على اللثة والأنسجة الرخوة. يلاحظ معظم المرضى نزيفاً وتورماً أقل وتعافياً أسرع.",
    },
    facts: [
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Gum shaping, gum disease, soft tissue", ar: "تشكيل اللثة، أمراض اللثة، الأنسجة الرخوة" } },
    ],
  },
  {
    id: "5",
    slug: "3d-printing-lab",
    name: { en: "In-house 3D Printing", ar: "الطباعة ثلاثية الأبعاد داخل العيادة" },
    shortDescription: {
      en: "Models, guides and appliances made right here.",
      ar: "نماذج وأدلة وأجهزة تُصنع هنا في العيادة.",
    },
    description: {
      en: "Our 3D printers turn your digital scans into study models, surgical guides, retainers and temporary restorations, which means fewer outside lab delays and a better fit.",
      ar: "تحوّل طابعاتنا ثلاثية الأبعاد المسوحات الرقمية إلى نماذج دراسية وأدلة جراحية ومثبتات وتركيبات مؤقتة، مما يعني تأخيراً أقل من المختبرات الخارجية وتطابقاً أفضل.",
    },
    image: "/images/tech/3d-printing-lab.jpg",
    featured: false,
    order: 5,
    summary: {
      en: "Printing in the clinic means the things you need are made from your exact scan, checked by your own dentist, and ready sooner.",
      ar: "الطباعة داخل العيادة تعني أن ما تحتاجه يُصنع من مسحك الدقيق، ويراجعه طبيبك بنفسه، ويكون جاهزاً أسرع.",
    },
    facts: [
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Models, surgical guides, retainers", ar: "النماذج، الأدلة الجراحية، المثبتات" } },
    ],
  },
  {
    id: "6",
    slug: "digital-smile-design",
    name: { en: "Digital Smile Design", ar: "تصميم الابتسامة الرقمي" },
    shortDescription: {
      en: "See your new smile before treatment starts.",
      ar: "شاهد ابتسامتك الجديدة قبل بدء العلاج.",
    },
    description: {
      en: "Using photos, video and a 3D scan, we design your new smile on screen to suit your face. You can see it, give feedback and even try a mock-up before we touch a single tooth.",
      ar: "باستخدام الصور والفيديو والمسح ثلاثي الأبعاد نصمم ابتسامتك الجديدة على الشاشة بما يناسب وجهك. يمكنك رؤيتها وإبداء رأيك وحتى تجربة نموذج مؤقت قبل أن نلمس أي سن.",
    },
    image: "/images/tech/smile-design-station.jpg",
    featured: false,
    order: 6,
    summary: {
      en: "Digital smile design takes the guesswork out of veneers and cosmetic work. You'll know what your smile will look like before you commit.",
      ar: "يزيل تصميم الابتسامة الرقمي التخمين من القشور والعلاجات التجميلية، فتعرف شكل ابتسامتك قبل أن تلتزم.",
    },
    facts: [
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Veneers, smile makeovers", ar: "القشور، تجميل الابتسامة" } },
    ],
  },
];
