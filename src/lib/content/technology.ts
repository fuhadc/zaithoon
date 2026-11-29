import type { Technology } from "@/types";

/**
 * Built-in technology content (used until entries are added in Admin > Technology).
 * Keep to 6 sections max and 5 FAQs max per page.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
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
      en: "Our intraoral scanner replaces goopy impression trays with a quick digital scan of your teeth. A small wand takes thousands of pictures as it moves around your mouth and builds a detailed 3D model on screen. We use it for aligners, crowns, veneers, retainers and night guards, and most scans take just a few minutes.",
      ar: "يستبدل الماسح الضوئي داخل الفم قوالب الطبعات المزعجة بمسح رقمي سريع لأسنانك. تلتقط عصا صغيرة آلاف الصور أثناء تحركها داخل فمك، وتبني نموذجاً ثلاثي الأبعاد دقيقاً على الشاشة. نستخدمه للتقويم الشفاف والتيجان والقشور والمثبتات والواقيات الليلية، وتستغرق معظم المسوحات بضع دقائق فقط.",
    },
    facts: [
      { label: { en: "Scan time", ar: "مدة المسح" }, value: { en: "Usually a few minutes", ar: "عادةً بضع دقائق" } },
      { label: { en: "Impression trays", ar: "قوالب الطبعات" }, value: { en: "Not needed", ar: "لا حاجة إليها" } },
      { label: { en: "Pain", ar: "الألم" }, value: { en: "None", ar: "لا يوجد" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Aligners, crowns, veneers, guards", ar: "التقويم الشفاف، التيجان، القشور، الواقيات" } },
    ],
    sections: [
      {
        heading: { en: "What an intraoral scanner is", ar: "ما هو الماسح الضوئي داخل الفم" },
        body: {
          en: `An intraoral scanner is a small handheld wand, about the size of an electric toothbrush, connected to a computer. As we move it around your teeth, it captures thousands of images every second and stitches them together into a 3D model of your teeth, gums and bite.

This model is called a digital impression. It does the same job as the old trays filled with putty, but without the mess or the wait for putty to set.

You can watch your teeth appear on the screen as we scan. Many patients find it interesting to see their own bite in 3D for the first time, and it makes it easier for us to explain what we're seeing.

The scan goes straight into our planning software, so it can be used for treatment planning, sent to a lab, or printed in our [3D printing lab](/technology/3d-printing-lab).`,
          ar: `الماسح الضوئي داخل الفم عصا صغيرة محمولة، بحجم فرشاة الأسنان الكهربائية تقريباً، متصلة بجهاز كمبيوتر. وبينما نحركها حول أسنانك، تلتقط آلاف الصور في كل ثانية وتجمعها في نموذج ثلاثي الأبعاد لأسنانك ولثتك وعضتك.

يُسمى هذا النموذج الطبعة الرقمية. وهو يؤدي عمل القوالب القديمة المملوءة بالمعجون، لكن دون فوضى ودون انتظار حتى تتصلب المادة.

يمكنك مشاهدة أسنانك وهي تظهر على الشاشة أثناء المسح. ويجد كثير من المرضى متعة في رؤية عضتهم بتقنية ثلاثية الأبعاد لأول مرة، وهذا يسهّل علينا شرح ما نراه.

يذهب المسح مباشرة إلى برنامج التخطيط لدينا، فيمكن استخدامه في التخطيط للعلاج، أو إرساله إلى المختبر، أو طباعته في [مختبر الطباعة ثلاثية الأبعاد](/technology/3d-printing-lab) لدينا.`,
        },
      },
      {
        heading: { en: "What we use it for", ar: "متى نستخدمه" },
        body: {
          en: `We use the scanner whenever we need an accurate record of your teeth. The most common reasons are:

- **Clear aligners:** the scan is the starting point for planning every tray. See [clear aligners](/services/clear-aligners).
- **Crowns and bridges:** we scan the prepared tooth and your bite so the crown fits closely. See [dental crowns](/services/dental-crowns).
- **Veneers and smile design:** the scan helps us design your new smile and make a trial version. See [porcelain veneers](/services/porcelain-veneers).
- **Retainers:** a scan at the end of orthodontic treatment, or for a replacement retainer. See [retainers](/services/retainers).
- **Night guards and sports guards:** custom guards that fit snugly. See [night guards](/services/night-guards).
- **Tracking changes:** comparing scans over time to check wear, gum recession or tooth movement.

For some dentures and complex cases, traditional impressions can still give a better result, and we'll use them where that's true.`,
          ar: `نستخدم الماسح كلما احتجنا إلى سجل دقيق لأسنانك. وأكثر الأسباب شيوعاً:

- **التقويم الشفاف:** المسح هو نقطة البداية في التخطيط لكل قالب. اطلع على [التقويم الشفاف](/services/clear-aligners).
- **التيجان والجسور:** نمسح السن المحضّرة وعضتك حتى يلائم التاج السن بدقة. اطلع على [تيجان الأسنان](/services/dental-crowns).
- **القشور وتصميم الابتسامة:** يساعدنا المسح على تصميم ابتسامتك الجديدة وصنع نسخة تجريبية. اطلع على [قشور البورسلين](/services/porcelain-veneers).
- **المثبتات:** مسح في نهاية علاج التقويم، أو لصنع مثبّت بديل. اطلع على [المثبتات](/services/retainers).
- **الواقيات الليلية والرياضية:** واقيات مخصصة تلائم أسنانك بإحكام. اطلع على [الواقي الليلي](/services/night-guards).
- **متابعة التغيرات:** مقارنة المسوحات مع الوقت للتحقق من التآكل أو انحسار اللثة أو تحرك الأسنان.

في بعض حالات أطقم الأسنان والحالات المعقدة، ما زالت الطبعات التقليدية تعطي نتيجة أفضل، وسنستخدمها عندما يكون ذلك صحيحاً.`,
        },
      },
      {
        heading: { en: "How it compares to traditional impressions", ar: "الفرق بينه وبين الطبعات التقليدية" },
        body: {
          en: `With traditional impressions, a tray full of soft putty is pressed over your teeth and held there for a few minutes while it sets. Many people find it uncomfortable, and some gag. If the impression has a bubble or tears, it has to be taken again.

A digital scan is different in a few ways:

- **More comfortable:** there's no putty, and you can breathe and swallow normally. We can pause at any time.
- **Accurate:** the scanner captures fine detail, and we can check the scan on screen straight away. If a spot is missing, we simply rescan that area.
- **Faster turnaround:** the file can go straight to planning or printing, without posting physical moulds.
- **Easier to see:** you can view your teeth in 3D and see exactly what we're talking about.
- **Kept on record:** your scan is saved, so we can compare it with future scans or use it again if you need a replacement retainer or guard.

For most patients, it makes a visit that used to be one of the least pleasant parts of treatment quick and easy.`,
          ar: `في الطبعات التقليدية، يُضغط قالب مملوء بمعجون طري على أسنانك ويبقى هناك بضع دقائق حتى يتصلب. يجد كثير من الناس ذلك مزعجاً، ويشعر بعضهم بالغثيان. وإذا ظهرت في الطبعة فقاعة أو تمزقت، يجب أخذها من جديد.

أما المسح الرقمي فيختلف في عدة نواحٍ:

- **أكثر راحة:** لا يوجد معجون، ويمكنك التنفس والبلع بشكل طبيعي، ويمكننا التوقف في أي وقت.
- **دقيق:** يلتقط الماسح التفاصيل الدقيقة، ونستطيع التحقق من المسح على الشاشة فوراً. وإذا نقص جزء ما، نعيد مسح تلك المنطقة فقط.
- **تجهيز أسرع:** يمكن إرسال الملف مباشرة للتخطيط أو الطباعة، دون إرسال قوالب فعلية.
- **أسهل في الفهم:** ترى أسنانك بتقنية ثلاثية الأبعاد، وتعرف بالضبط ما نتحدث عنه.
- **محفوظ في السجل:** يُحفظ مسحك، فنستطيع مقارنته بالمسوحات المستقبلية أو استخدامه مجدداً إذا احتجت إلى مثبّت أو واقٍ بديل.

بالنسبة لمعظم المرضى، يجعل ذلك خطوة كانت من أقل أجزاء العلاج راحة سريعة وسهلة.`,
        },
      },
      {
        heading: { en: "What a scan feels like", ar: "كيف يكون الشعور أثناء المسح" },
        body: {
          en: `Here's what happens during a scan:

- **Getting ready:** you sit back in the chair. We may dry your teeth with a gentle puff of air, since saliva can blur the images.
- **Scanning:** we move the wand slowly over the top teeth, then the bottom teeth. It feels a bit like having your teeth gently brushed with something smooth and slightly warm. There's no noise apart from the computer.
- **Your bite:** you close your teeth together for a few seconds while we scan from the side, so we know exactly how your teeth meet.
- **Checking:** we look over the 3D model on screen with you and fill in any gaps.

A full scan of both jaws usually takes a few minutes. A single tooth for a crown is quicker still.

If you have a strong gag reflex, a sensitive mouth or trouble keeping your mouth open, tell us. We'll take breaks, and the small wand is usually much easier to manage than a tray.`,
          ar: `هذا ما يحدث أثناء المسح:

- **الاستعداد:** تجلس مسترخياً على الكرسي، وقد نجفف أسنانك بنفخة هواء لطيفة، لأن اللعاب قد يجعل الصور غير واضحة.
- **المسح:** نحرك العصا ببطء فوق الأسنان العلوية ثم السفلية. ويشبه الشعور تنظيف أسنانك بلطف بشيء ناعم ودافئ قليلاً. ولا يوجد أي صوت سوى صوت الكمبيوتر.
- **عضتك:** تُطبق أسنانك لبضع ثوانٍ بينما نمسح من الجانب، حتى نعرف بالضبط طريقة التقاء أسنانك.
- **التحقق:** نراجع النموذج ثلاثي الأبعاد على الشاشة معك ونكمل أي فراغات.

يستغرق المسح الكامل للفكين عادةً بضع دقائق، ويكون مسح سن واحدة لتاج أسرع من ذلك.

إذا كان لديك منعكس غثيان قوي، أو فم حساس، أو صعوبة في إبقاء فمك مفتوحاً، فأخبرنا. سنأخذ استراحات، والعصا الصغيرة أسهل عادةً بكثير من القالب.`,
        },
      },
      {
        heading: { en: "Is it safe?", ar: "هل هو آمن؟" },
        body: {
          en: `Yes. An intraoral scanner uses light to capture images of your teeth, much like a camera. It doesn't use X-rays or radiation, so it's safe for children, adults and during pregnancy.

The tip of the wand is cleaned and disinfected between patients.

Because there's no radiation, we can scan as often as needed, for example to check how aligners are tracking, without any concern about exposure.

A scan doesn't replace X-rays, though. It shows the surface of your teeth and gums, not what's inside the tooth or under the gum. For that, we use [digital X-rays](/technology/digital-x-rays) or, when needed, a [CBCT 3D scan](/technology/cbct-3d-imaging).`,
          ar: `نعم. يستخدم الماسح الضوئي داخل الفم الضوء لالتقاط صور أسنانك، مثل الكاميرا تقريباً. ولا يستخدم الأشعة السينية أو الإشعاع، فهو آمن للأطفال والبالغين وأثناء الحمل.

يُنظّف طرف العصا ويُعقّم بين المرضى.

ولعدم وجود إشعاع، نستطيع إجراء المسح كلما احتجنا إليه، مثلاً للتحقق من سير التقويم الشفاف، دون أي قلق من التعرض للإشعاع.

لكن المسح لا يغني عن الأشعة. فهو يُظهر سطح أسنانك ولثتك، وليس ما بداخل السن أو تحت اللثة. ولذلك نستخدم [الأشعة الرقمية](/technology/digital-x-rays)، أو [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) عند الحاجة.`,
        },
      },
      {
        heading: { en: "Why it matters for your treatment", ar: "لماذا يهم ذلك لعلاجك" },
        body: {
          en: `A good fit starts with a good record. When a crown, aligner or guard is made from an accurate scan, it's more likely to fit well first time, with fewer adjustments and fewer repeat appointments.

It also helps with planning. For aligners and smile design, the scan lets us show you a preview of how your teeth could move or look before treatment starts. You can ask questions and make decisions with something real in front of you.

And it saves time. Scans can go straight to our in-house printing or to a lab without delays, and they're kept on file for the future.

If your treatment needs a scan, we'll do it right here in the clinic as part of your visit.`,
          ar: `الملاءمة الجيدة تبدأ بسجل جيد. فعندما يُصنع التاج أو قالب التقويم أو الواقي من مسح دقيق، يزيد احتمال أن يلائم من المرة الأولى، مع تعديلات أقل ومواعيد متكررة أقل.

كما يساعد في التخطيط. ففي التقويم الشفاف وتصميم الابتسامة، يتيح لنا المسح أن نريك معاينة لكيفية تحرك أسنانك أو شكلها قبل بدء العلاج، فتطرح أسئلتك وتتخذ قراراتك وأمامك شيء ملموس.

ويوفر الوقت أيضاً. إذ يمكن إرسال المسوحات مباشرة إلى الطباعة داخل العيادة أو إلى المختبر دون تأخير، وتُحفظ في الملف للمستقبل.

إذا احتاج علاجك إلى مسح، فسنجريه هنا في العيادة ضمن زيارتك.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "Does a digital scan hurt?", ar: "هل المسح الرقمي مؤلم؟" },
        answer: {
          en: "No. The wand glides over your teeth and gums. There's no putty and no injection, and you can breathe and swallow normally.",
          ar: "لا. تنزلق العصا فوق أسنانك ولثتك، دون معجون ودون حقن، ويمكنك التنفس والبلع بشكل طبيعي.",
        },
      },
      {
        question: { en: "How long does a scan take?", ar: "كم يستغرق المسح؟" },
        answer: {
          en: "Usually a few minutes for both jaws. A single tooth for a crown is quicker.",
          ar: "عادةً بضع دقائق للفكين معاً، ويكون مسح سن واحدة لتاج أسرع من ذلك.",
        },
      },
      {
        question: { en: "Does it use radiation?", ar: "هل يستخدم الإشعاع؟" },
        answer: {
          en: "No. It uses light, like a camera, so it's safe for children and during pregnancy.",
          ar: "لا. يستخدم الضوء مثل الكاميرا، لذا فهو آمن للأطفال وأثناء الحمل.",
        },
      },
      {
        question: { en: "I have a strong gag reflex. Will I manage?", ar: "لدي منعكس غثيان قوي، هل سأتحمل المسح؟" },
        answer: {
          en: "Most people with a strong gag reflex find a scan much easier than impression trays. Tell us, and we'll go slowly and take breaks.",
          ar: "يجد معظم من لديهم منعكس غثيان قوي أن المسح أسهل بكثير من قوالب الطبعات. أخبرنا وسنتمهل ونأخذ استراحات.",
        },
      },
      {
        question: { en: "Can I see my scan?", ar: "هل يمكنني رؤية المسح الخاص بي؟" },
        answer: {
          en: "Yes. You can watch it build on screen as we scan, and we'll walk you through it afterwards.",
          ar: "نعم. يمكنك مشاهدته وهو يتكون على الشاشة أثناء المسح، وسنشرحه لك بعد ذلك.",
        },
      },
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
      en: "Digital X-rays show what's happening inside your teeth and below the gum, such as decay between teeth, infection at the root tip and the level of the bone. A small sensor captures the image and shows it on screen in seconds, so we can talk you through it in the same visit. They use a lower dose of radiation than older film X-rays, and we only take them when they're needed.",
      ar: "تُظهر الأشعة الرقمية ما يحدث داخل أسنانك وتحت اللثة، مثل التسوس بين الأسنان والالتهاب عند طرف الجذر ومستوى العظم. يلتقط مستشعر صغير الصورة ويعرضها على الشاشة خلال ثوانٍ، فنشرحها لك في الزيارة نفسها. وتستخدم جرعة إشعاع أقل من أشعة الأفلام القديمة، ولا نلتقطها إلا عند الحاجة.",
    },
    facts: [
      { label: { en: "Results", ar: "النتائج" }, value: { en: "On screen in seconds", ar: "على الشاشة خلال ثوانٍ" } },
      { label: { en: "Dose", ar: "الجرعة" }, value: { en: "Lower than film X-rays", ar: "أقل من أشعة الأفلام" } },
      { label: { en: "How often", ar: "عدد المرات" }, value: { en: "Only when needed", ar: "عند الحاجة فقط" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Check-ups, decay, roots, bone", ar: "الفحص الدوري، التسوس، الجذور، العظم" } },
    ],
    sections: [
      {
        heading: { en: "What digital X-rays are", ar: "ما هي الأشعة الرقمية" },
        body: {
          en: `A dental X-ray lets us see the parts of your mouth we can't see with our eyes: between the teeth, inside them, and below the gum where the roots and bone are.

With digital X-rays, a small sensor replaces the old photographic film. The sensor picks up the X-ray and sends the image straight to a computer, where it appears on screen within seconds. There's no film to develop, so there's no waiting.

On screen, we can zoom in, adjust the brightness and contrast, and measure. That makes small problems easier to spot, and it means we can turn the screen toward you and show you exactly what we're looking at.

Digital images are saved in your record, so we can compare them over time and see whether something is changing.`,
          ar: `تتيح لنا أشعة الأسنان رؤية أجزاء من فمك لا نستطيع رؤيتها بأعيننا: ما بين الأسنان، وداخلها، وتحت اللثة حيث الجذور والعظم.

في الأشعة الرقمية، يحل مستشعر صغير محل الفيلم القديم. يلتقط المستشعر الأشعة ويرسل الصورة مباشرة إلى الكمبيوتر، فتظهر على الشاشة خلال ثوانٍ، دون تحميض ودون انتظار.

على الشاشة نستطيع تكبير الصورة، وضبط السطوع والتباين، وإجراء القياسات. وهذا يسهّل اكتشاف المشكلات الصغيرة، ويعني أننا نستطيع أن ندير الشاشة نحوك ونريك بالضبط ما ننظر إليه.

تُحفظ الصور الرقمية في سجلك، فنستطيع مقارنتها مع الوقت لنرى ما إذا كان شيء ما يتغير.`,
        },
      },
      {
        heading: { en: "What they show", ar: "ما الذي تُظهره" },
        body: {
          en: `Digital X-rays help us find and keep an eye on:

- **Decay between teeth:** where cavities often start and can't be seen in the mirror
- **Decay under fillings and crowns:** which can develop at the edges over time
- **Infection at the root tip:** such as an abscess, which may need [root canal treatment](/services/root-canal-treatment)
- **Bone level:** bone loss from gum disease, which helps plan [gum disease treatment](/services/gum-disease-treatment)
- **Root shape and length:** before root canals, extractions or orthodontics
- **Developing teeth:** in children, to check adult teeth are forming and coming through normally
- **Wisdom teeth:** their position and whether they're stuck. See [wisdom tooth removal](/services/wisdom-tooth-removal).
- **Implants and bridges:** checking the bone around them over time

There are a few types. Small bitewing X-rays show the back teeth from top to bottom and are best for spotting decay between them. Periapical X-rays show a whole tooth, root and all. A panoramic X-ray shows your whole mouth in one wide image.

When we need to see in three dimensions, for example to plan an implant, we use a [CBCT 3D scan](/technology/cbct-3d-imaging) instead.`,
          ar: `تساعدنا الأشعة الرقمية على اكتشاف ومتابعة:

- **التسوس بين الأسنان:** حيث تبدأ التجاويف غالباً ولا يمكن رؤيتها في المرآة
- **التسوس تحت الحشوات والتيجان:** الذي قد يتكون عند الحواف مع الوقت
- **الالتهاب عند طرف الجذر:** مثل الخراج، الذي قد يحتاج إلى [علاج العصب](/services/root-canal-treatment)
- **مستوى العظم:** فقدان العظم بسبب أمراض اللثة، مما يساعد في التخطيط لـ[علاج أمراض اللثة](/services/gum-disease-treatment)
- **شكل الجذور وطولها:** قبل علاج العصب أو الخلع أو التقويم
- **الأسنان النامية:** لدى الأطفال، للتأكد من أن الأسنان الدائمة تتكون وتظهر بشكل طبيعي
- **أضراس العقل:** موضعها وما إذا كانت منطمرة. اطلع على [خلع ضرس العقل](/services/wisdom-tooth-removal).
- **الزرعات والجسور:** متابعة العظم حولها مع الوقت

هناك عدة أنواع. تُظهر صور الأشعة الجانبية الصغيرة الأسنان الخلفية من أعلى إلى أسفل، وهي الأفضل لاكتشاف التسوس بينها. وتُظهر الأشعة الذروية السن كاملة مع جذرها. أما الأشعة البانورامية فتُظهر فمك كله في صورة واحدة عريضة.

وعندما نحتاج إلى رؤية ثلاثية الأبعاد، مثلاً للتخطيط لزرعة، نستخدم [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) بدلاً من ذلك.`,
        },
      },
      {
        heading: { en: "How they compare to film X-rays", ar: "الفرق بينها وبين أشعة الأفلام" },
        body: {
          en: `Digital X-rays work on the same principle as film, but with some clear advantages:

- **Lower dose:** digital sensors are more sensitive than film, so they need less radiation to produce a clear image.
- **Instant results:** the image appears on screen within seconds, with no developing time.
- **Clearer detail:** we can zoom, adjust contrast and measure, which helps us spot small changes.
- **Easy to share:** images can be shown to you on screen, compared over time, or sent to a specialist if needed.
- **No chemicals:** there's no film processing, which is better for the environment.

If you have older X-rays from another clinic, bring them along. We can often compare them with your new images.`,
          ar: `تعمل الأشعة الرقمية بالمبدأ نفسه الذي تعمل به أشعة الأفلام، لكن مع مزايا واضحة:

- **جرعة أقل:** المستشعرات الرقمية أكثر حساسية من الفيلم، فتحتاج إلى إشعاع أقل للحصول على صورة واضحة.
- **نتائج فورية:** تظهر الصورة على الشاشة خلال ثوانٍ، دون وقت للتحميض.
- **تفاصيل أوضح:** نستطيع التكبير وضبط التباين والقياس، مما يساعدنا على اكتشاف التغيرات الصغيرة.
- **سهولة المشاركة:** يمكن عرض الصور عليك على الشاشة، أو مقارنتها مع الوقت، أو إرسالها إلى أخصائي عند الحاجة.
- **دون مواد كيميائية:** لا حاجة إلى تحميض الأفلام، وهذا أفضل للبيئة.

إذا كانت لديك صور أشعة قديمة من مكان آخر، فأحضرها معك، فنستطيع غالباً مقارنتها بصورك الجديدة.`,
        },
      },
      {
        heading: { en: "How often you need them", ar: "كم مرة تحتاج إليها" },
        body: {
          en: `There's no fixed schedule. We take X-rays when the information will help, based on your age, your risk of decay and gum disease, and any symptoms.

As a general guide:

- **Adults with healthy teeth and low risk:** bitewing X-rays every year or two
- **Adults at higher risk of decay or gum disease:** more often, sometimes every 6 to 12 months
- **Children:** depending on their risk of decay and how their teeth are developing, often every 1 to 2 years
- **New patients:** we may take X-rays at your first visit if we don't have recent ones
- **When there's a problem:** pain, swelling or a suspected crack or infection, to find the cause
- **During treatment:** for example during root canal treatment or around implant placement

If you've had X-rays recently at another clinic, let us know, and we can often use those instead of taking new ones.

We'll always explain why we're recommending an X-ray, and you're welcome to ask.`,
          ar: `لا يوجد جدول ثابت. نلتقط الأشعة عندما تكون المعلومات مفيدة، بناءً على عمرك، ودرجة تعرضك للتسوس وأمراض اللثة، وأي أعراض لديك.

كدليل عام:

- **البالغون أصحاب الأسنان السليمة ومنخفضو الخطورة:** صور الأشعة الجانبية كل سنة أو سنتين
- **البالغون الأكثر عرضة للتسوس أو أمراض اللثة:** أكثر من ذلك، أحياناً كل ٦ إلى ١٢ شهراً
- **الأطفال:** حسب درجة تعرضهم للتسوس وطريقة نمو أسنانهم، غالباً كل سنة إلى سنتين
- **المرضى الجدد:** قد نلتقط الأشعة في زيارتك الأولى إذا لم تكن لدينا صور حديثة
- **عند وجود مشكلة:** ألم أو تورم أو اشتباه في شرخ أو عدوى، لتحديد السبب
- **أثناء العلاج:** مثلاً أثناء علاج العصب أو عند وضع الزرعات

إذا التقطت صور أشعة حديثاً في عيادة أخرى، فأخبرنا، فنستطيع غالباً استخدامها بدلاً من التقاط صور جديدة.

سنشرح لك دائماً سبب توصيتنا بالأشعة، ويسعدنا أن تسأل.`,
        },
      },
      {
        heading: { en: "Safety, and a note on pregnancy", ar: "السلامة، وملاحظة حول الحمل" },
        body: {
          en: `Dental X-rays use a very small dose of radiation, and digital X-rays use less than film. We also keep the dose as low as possible by:

- Only taking X-rays when they'll help your care
- Taking only the images we need
- Using the right settings for each patient, especially children
- Using a protective collar or apron where it's recommended

**Pregnancy:** if you're pregnant or think you might be, tell us before any X-ray. We avoid routine X-rays during pregnancy. If you have a dental problem that needs one, for example a painful infection, we'll talk it through with you first. In some cases, an X-ray is the safer choice, as it lets us treat the problem properly. In others, we'll postpone until after your baby is born.

**Children:** children are more sensitive to radiation, so we use child-specific settings and only take X-rays when they'll make a real difference to their care.

If you have any worries about radiation, ask us. We're happy to explain the dose and why we think an X-ray is needed.`,
          ar: `تستخدم أشعة الأسنان جرعة إشعاع صغيرة جداً، والأشعة الرقمية تستخدم أقل من الأفلام. كما نبقي الجرعة في أدنى حد ممكن من خلال:

- عدم التقاط الأشعة إلا عندما تفيد رعايتك
- التقاط الصور التي نحتاجها فقط
- استخدام الإعدادات المناسبة لكل مريض، خاصة الأطفال
- استخدام واقي الرقبة أو المريلة الواقية حيث يُوصى بذلك

**الحمل:** إذا كنتِ حاملاً أو تعتقدين أنكِ قد تكونين حاملاً، فأخبرينا قبل أي أشعة. نتجنب الأشعة الروتينية أثناء الحمل. وإذا كانت لديكِ مشكلة في الأسنان تحتاج إليها، مثل عدوى مؤلمة، فسنناقش الأمر معكِ أولاً. ففي بعض الحالات تكون الأشعة هي الخيار الأكثر أماناً لأنها تتيح لنا علاج المشكلة بشكل صحيح، وفي حالات أخرى نؤجلها إلى ما بعد الولادة.

**الأطفال:** الأطفال أكثر حساسية للإشعاع، لذا نستخدم إعدادات مخصصة لهم، ولا نلتقط الأشعة إلا عندما تصنع فرقاً حقيقياً في رعايتهم.

إذا كان لديك أي قلق بشأن الإشعاع، فاسألنا. يسعدنا أن نشرح لك الجرعة وسبب اعتقادنا بأن الأشعة ضرورية.`,
        },
      },
      {
        heading: { en: "What to expect, and why it matters", ar: "ماذا تتوقع، ولماذا يهم ذلك" },
        body: {
          en: `Taking a digital X-ray is quick:

- **Getting ready:** we may place a protective collar, and ask you to remove glasses, earrings or anything metal near your mouth.
- **The sensor:** a small, flat sensor is placed in your mouth, often with a holder you bite on to keep it steady. For a panoramic X-ray, you stand in a machine that moves around your head instead.
- **The image:** you keep still for a second while the image is taken. You won't feel anything.
- **Results:** the image appears on screen straight away, and we'll talk you through it.

The sensor can feel a little bulky in the mouth for a moment. If you have a strong gag reflex, tell us, and we'll take it slowly.

X-rays matter because so many problems start out of sight. Finding decay between teeth while it's small, or spotting bone loss early, usually means simpler treatment. They also help us plan carefully, so treatments like root canals, implants and extractions go as smoothly as possible.

Due a check-up? Book your [dental exam](/services/dental-exam), and we'll take X-rays if they're needed.`,
          ar: `التقاط صورة الأشعة الرقمية سريع:

- **الاستعداد:** قد نضع واقياً للرقبة، ونطلب منك إزالة النظارات أو الأقراط أو أي قطع معدنية قرب فمك.
- **المستشعر:** يوضع مستشعر صغير مسطح في فمك، غالباً مع حامل تعض عليه ليبقى ثابتاً. أما في الأشعة البانورامية، فتقف داخل جهاز يدور حول رأسك بدلاً من ذلك.
- **الصورة:** تبقى ثابتاً لثانية بينما تُلتقط الصورة، ولن تشعر بأي شيء.
- **النتائج:** تظهر الصورة على الشاشة مباشرة، وسنشرحها لك.

قد تشعر بأن المستشعر كبير قليلاً في فمك للحظة. وإذا كان لديك منعكس غثيان قوي فأخبرنا، وسنتمهل.

الأشعة مهمة لأن مشكلات كثيرة تبدأ بعيداً عن الأنظار. فاكتشاف التسوس بين الأسنان وهو صغير، أو ملاحظة فقدان العظم مبكراً، يعني عادةً علاجاً أبسط. كما تساعدنا على التخطيط بعناية، حتى تسير علاجات مثل علاج العصب والزراعة والخلع بأكبر قدر ممكن من السلاسة.

حان موعد فحصك؟ احجز [فحص الأسنان](/services/dental-exam)، وسنلتقط الأشعة إذا كانت ضرورية.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "Are dental X-rays safe?", ar: "هل أشعة الأسنان آمنة؟" },
        answer: {
          en: "Yes. They use a very small dose of radiation, and digital X-rays use less than film. We only take them when they'll help your care.",
          ar: "نعم. تستخدم جرعة إشعاع صغيرة جداً، والأشعة الرقمية تستخدم أقل من الأفلام. ولا نلتقطها إلا عندما تفيد رعايتك.",
        },
      },
      {
        question: { en: "Why do I need X-rays if nothing hurts?", ar: "لماذا أحتاج إلى أشعة إذا لم أكن أشعر بألم؟" },
        answer: {
          en: "Decay between teeth and early bone loss usually don't hurt. X-rays let us catch them early, when treatment is simpler.",
          ar: "التسوس بين الأسنان وفقدان العظم المبكر لا يسببان ألماً عادةً. وتتيح لنا الأشعة اكتشافهما مبكراً، حين يكون العلاج أبسط.",
        },
      },
      {
        question: { en: "Can I have X-rays while pregnant?", ar: "هل يمكنني إجراء الأشعة أثناء الحمل؟" },
        answer: {
          en: "We avoid routine X-rays during pregnancy. If one is needed for a dental problem, we'll discuss it with you first. Always tell us if you're pregnant or might be.",
          ar: "نتجنب الأشعة الروتينية أثناء الحمل. وإذا كانت ضرورية لمشكلة في الأسنان، فسنناقشها معكِ أولاً. أخبرينا دائماً إذا كنتِ حاملاً أو قد تكونين كذلك.",
        },
      },
      {
        question: { en: "How often will I need X-rays?", ar: "كم مرة سأحتاج إلى الأشعة؟" },
        answer: {
          en: "It depends on your risk and symptoms. Many adults with healthy teeth need them every year or two, and some need them more often.",
          ar: "يعتمد ذلك على درجة الخطورة لديك والأعراض. يحتاج كثير من البالغين أصحاب الأسنان السليمة إليها كل سنة أو سنتين، وبعضهم يحتاج إليها أكثر.",
        },
      },
      {
        question: { en: "Can I see my X-rays?", ar: "هل يمكنني رؤية صور الأشعة؟" },
        answer: {
          en: "Yes. They appear on screen straight away, and we'll show you and explain what they show.",
          ar: "نعم. تظهر على الشاشة مباشرة، وسنريك إياها ونشرح ما تُظهره.",
        },
      },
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
      en: "A dental laser is a precise beam of light we use to work on the gums and other soft tissue in the mouth. It can reshape gums, help treat gum disease and handle small procedures with less bleeding than a scalpel, and many patients heal more comfortably afterwards. Lasers are one tool among many, and we'll only use one when it's the right fit for your treatment.",
      ar: "ليزر الأسنان شعاع ضوئي دقيق نستخدمه في العمل على اللثة والأنسجة الرخوة الأخرى في الفم. يمكنه إعادة تشكيل اللثة، والمساعدة في علاج أمراضها، وإجراء عمليات صغيرة بنزيف أقل من المشرط، ويتعافى كثير من المرضى براحة أكبر بعده. والليزر أداة من بين أدوات كثيرة، ولن نستخدمه إلا عندما يكون مناسباً لعلاجك.",
    },
    facts: [
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Gum shaping, gum disease, soft tissue", ar: "تشكيل اللثة، أمراض اللثة، الأنسجة الرخوة" } },
      { label: { en: "Bleeding", ar: "النزيف" }, value: { en: "Usually minimal", ar: "قليل عادةً" } },
      { label: { en: "Anaesthetic", ar: "التخدير" }, value: { en: "Often local, sometimes none", ar: "موضعي غالباً، وأحياناً لا حاجة إليه" } },
      { label: { en: "Healing", ar: "الشفاء" }, value: { en: "Often quicker and more comfortable", ar: "غالباً أسرع وأكثر راحة" } },
    ],
    sections: [
      {
        heading: { en: "What laser dentistry is", ar: "ما هو طب الأسنان بالليزر" },
        body: {
          en: `A dental laser produces a narrow, focused beam of light energy. When it touches soft tissue like the gums, it gently removes or reshapes a very thin layer at a time. At the same time, it seals small blood vessels and nerve endings, which is why there's usually so little bleeding.

At Zaytoon we use our laser for soft tissue work. That means gums, the small folds of tissue that attach the lips and tongue, and other areas inside the mouth. It's controlled from a touchscreen console, where your dentist sets the power to suit each procedure.

During treatment, you and your dentist wear protective glasses. You may hear a soft clicking or popping sound and notice a slight smell as the tissue is treated. Most people find it far less dramatic than they expected.

Lasers don't replace every instrument. They're one tool that works very well for certain jobs, and we'll explain when we think it will make a difference for you.`,
          ar: `ينتج ليزر الأسنان شعاعاً ضيقاً ومركزاً من الطاقة الضوئية. وعندما يلامس الأنسجة الرخوة مثل اللثة، يزيل أو يعيد تشكيل طبقة رقيقة جداً في كل مرة بلطف. وفي الوقت نفسه يغلق الأوعية الدموية الصغيرة والنهايات العصبية، ولهذا يكون النزيف قليلاً جداً عادةً.

نستخدم الليزر في زيتون للعمل على الأنسجة الرخوة، أي اللثة، والطيات الصغيرة التي تربط الشفتين واللسان، ومناطق أخرى داخل الفم. ويُتحكم فيه من وحدة بشاشة لمس، يضبط منها طبيبك القوة بما يناسب كل إجراء.

أثناء العلاج ترتدي أنت وطبيبك نظارات واقية. وقد تسمع صوت طقطقة خفيفاً وتلاحظ رائحة بسيطة أثناء معالجة النسيج. ويجد معظم الناس الأمر أبسط بكثير مما توقعوا.

لا يحل الليزر محل كل الأدوات. فهو أداة تنجح جداً في مهام معينة، وسنشرح لك متى نعتقد أنه سيصنع فرقاً في حالتك.`,
        },
      },
      {
        heading: { en: "What we use it for", ar: "متى نستخدمه" },
        body: {
          en: `These are the most common ways a soft tissue laser can help:

- **Gum shaping:** evening out an uneven gum line or reducing a gummy smile. See [gum contouring](/services/gum-contouring).
- **Gum disease:** used alongside deep cleaning to help treat inflamed tissue in the gum pockets. See [gum disease treatment](/services/gum-disease-treatment).
- **Overgrown gums:** trimming gum tissue that has grown over the teeth, sometimes after braces or due to certain medicines.
- **Tongue-tie and lip-tie:** releasing a tight band of tissue under the tongue or behind the lip, when it's affecting speech, feeding or the gums.
- **Exposing teeth:** uncovering a tooth that's partly under the gum, for example before a filling, crown or orthodontic bracket.
- **Mouth ulcers and cold sores:** in some cases, laser treatment can ease discomfort.

Your dentist will tell you whether the laser is the best choice for your procedure, or whether another method would be better.`,
          ar: `هذه أكثر الطرق التي يمكن أن يساعد بها ليزر الأنسجة الرخوة:

- **تشكيل اللثة:** تسوية خط لثة غير متساوٍ أو تقليل الابتسامة اللثوية. اطلع على [تشكيل اللثة](/services/gum-contouring).
- **أمراض اللثة:** يُستخدم إلى جانب التنظيف العميق للمساعدة في علاج الأنسجة الملتهبة داخل الجيوب اللثوية. اطلع على [علاج أمراض اللثة](/services/gum-disease-treatment).
- **تضخم اللثة:** قص نسيج اللثة الذي نما فوق الأسنان، أحياناً بعد التقويم أو بسبب بعض الأدوية.
- **ربطة اللسان والشفة:** تحرير الشريط المشدود من النسيج تحت اللسان أو خلف الشفة، عندما يؤثر على النطق أو الرضاعة أو اللثة.
- **كشف الأسنان:** كشف سن مغطاة جزئياً باللثة، مثلاً قبل حشوة أو تاج أو تركيب حاصرة تقويم.
- **قرح الفم والقروح الباردة:** في بعض الحالات قد يخفف العلاج بالليزر الانزعاج.

سيخبرك طبيبك ما إذا كان الليزر الخيار الأفضل لإجرائك، أو ما إذا كانت طريقة أخرى أنسب.`,
        },
      },
      {
        heading: { en: "What it feels like", ar: "كيف يكون الشعور" },
        body: {
          en: `For most procedures, we numb the area first with local anaesthetic, just as we would for any gum treatment. For very small procedures, a numbing gel may be enough.

During treatment:

- You'll wear protective glasses
- You may feel warmth or a light tapping sensation
- You may hear soft clicks or pops
- You may notice a slight smell, which is normal
- There's usually very little bleeding

Because the laser seals tissue as it works, you often won't need stitches. Many patients say the experience was gentler than they expected, especially compared to what they imagined surgery would be like.

If you're anxious, tell us. We'll explain each step before we start, and you can raise your hand to pause at any time.`,
          ar: `في معظم الإجراءات نخدّر المنطقة أولاً بالتخدير الموضعي، كما نفعل في أي علاج للثة. وفي الإجراءات الصغيرة جداً قد يكفي جل مخدر.

أثناء العلاج:

- سترتدي نظارات واقية
- قد تشعر بدفء أو نقر خفيف
- قد تسمع صوت طقطقة خفيفاً
- قد تلاحظ رائحة بسيطة، وهذا طبيعي
- يكون النزيف قليلاً جداً عادةً

لأن الليزر يغلق النسيج أثناء عمله، فغالباً لن تحتاج إلى غرز. ويقول كثير من المرضى إن التجربة كانت ألطف مما توقعوا، خاصة مقارنة بما تخيلوه عن الجراحة.

إذا كنت قلقاً فأخبرنا. سنشرح كل خطوة قبل أن نبدأ، ويمكنك رفع يدك للتوقف في أي وقت.`,
        },
      },
      {
        heading: { en: "Healing after laser treatment", ar: "الشفاء بعد العلاج بالليزر" },
        body: {
          en: `Healing after laser treatment is often more comfortable than after traditional methods, though everyone is different.

What to expect:

- **Mild tenderness:** for a few days, usually manageable with regular pain relief
- **A white or yellowish look:** on the treated gum at first, which is a normal part of healing and not an infection
- **Little or no swelling:** in many cases
- **Quick healing:** small areas often settle within one to two weeks

To help healing:

- Eat soft, cool food for the first few days
- Avoid spicy, crunchy or very hot food
- Brush gently around the area with a soft brush
- Rinse with warm salty water if we recommend it
- Avoid smoking, which slows healing

Call us if pain gets worse instead of better after a few days, if there's bleeding that won't stop, or if you notice swelling or a fever.`,
          ar: `يكون الشفاء بعد العلاج بالليزر غالباً أكثر راحة منه بعد الطرق التقليدية، مع أن كل شخص يختلف عن الآخر.

ما يمكنك توقعه:

- **ألم خفيف:** لبضعة أيام، ويمكن التعامل معه عادةً بالمسكنات العادية
- **مظهر أبيض أو مصفر:** على اللثة المعالجة في البداية، وهذا جزء طبيعي من الشفاء وليس عدوى
- **تورم قليل أو معدوم:** في كثير من الحالات
- **شفاء سريع:** تهدأ المناطق الصغيرة غالباً خلال أسبوع إلى أسبوعين

لمساعدة الشفاء:

- تناول أطعمة طرية وباردة في الأيام الأولى
- تجنب الأطعمة الحارة أو المقرمشة أو الساخنة جداً
- نظّف المنطقة بلطف بفرشاة ناعمة
- تمضمض بماء دافئ مالح إذا أوصيناك بذلك
- تجنب التدخين، فهو يبطئ الشفاء

اتصل بنا إذا ازداد الألم بدلاً من أن يتحسن بعد بضعة أيام، أو إذا كان هناك نزيف لا يتوقف، أو لاحظت تورماً أو حمى.`,
        },
      },
      {
        heading: { en: "What lasers can't do", ar: "ما لا يستطيع الليزر فعله" },
        body: {
          en: `Lasers are useful, but they're not magic, and it's worth being clear about their limits:

- **They don't replace good cleaning:** for gum disease, the laser helps alongside deep cleaning and home care. On its own, it won't fix the problem.
- **We don't use it for fillings:** we use our laser for soft tissue, and decay is still removed with standard instruments.
- **They don't suit every gum problem:** for example, a gummy smile caused by jaw growth or lip movement can't be fixed with gum shaping alone.
- **They don't grow back lost gum or bone:** if gums have receded or bone has been lost, the laser can't rebuild it.
- **They don't avoid all discomfort:** most procedures still need local anaesthetic, and some tenderness afterwards is normal.

If a laser isn't the best option for you, we'll say so and explain what would work better. Our aim is to use the right tool for the job.`,
          ar: `الليزر مفيد، لكنه ليس حلاً سحرياً، ومن المهم أن نكون واضحين بشأن حدوده:

- **لا يغني عن التنظيف الجيد:** في أمراض اللثة يساعد الليزر إلى جانب التنظيف العميق والعناية المنزلية، لكنه وحده لن يعالج المشكلة.
- **لا نستخدمه للحشوات:** نستخدم الليزر لدينا للأنسجة الرخوة، وما زال التسوس يُزال بالأدوات المعتادة.
- **لا يناسب كل مشكلات اللثة:** فالابتسامة اللثوية الناتجة عن نمو الفك أو حركة الشفة مثلاً لا يمكن علاجها بتشكيل اللثة وحده.
- **لا يعيد بناء اللثة أو العظم المفقود:** إذا انحسرت اللثة أو فُقد العظم، فلا يستطيع الليزر إعادة بنائهما.
- **لا يمنع كل الانزعاج:** ما زالت معظم الإجراءات تحتاج إلى تخدير موضعي، ومن الطبيعي الشعور ببعض الألم بعدها.

إذا لم يكن الليزر الخيار الأفضل لك، فسنخبرك بذلك ونشرح ما سينجح أكثر. هدفنا أن نستخدم الأداة المناسبة لكل مهمة.`,
        },
      },
      {
        heading: { en: "Why it matters for your treatment", ar: "لماذا يهم ذلك لعلاجك" },
        body: {
          en: `For the right procedures, a laser gives your dentist fine control. Gum tissue can be reshaped a thin layer at a time, which helps when the aim is an even, natural-looking gum line.

Less bleeding also makes it easier to see clearly while working, and often means no stitches. For many patients, that adds up to a more comfortable experience and a quicker return to normal eating.

Having the laser in the clinic means we can use it as part of your treatment without referring you elsewhere for many soft tissue procedures.

Wondering whether laser treatment could help you? Ask at your next visit, or book a consultation and we'll talk it through.`,
          ar: `في الإجراءات المناسبة، يمنح الليزر طبيبك تحكماً دقيقاً. إذ يمكن إعادة تشكيل نسيج اللثة طبقة رقيقة في كل مرة، وهذا يفيد عندما يكون الهدف خط لثة متساوياً وطبيعي المظهر.

كما أن قلة النزيف تسهّل الرؤية الواضحة أثناء العمل، وتعني غالباً عدم الحاجة إلى غرز. وبالنسبة لكثير من المرضى، يعني ذلك تجربة أكثر راحة وعودة أسرع إلى الأكل الطبيعي.

ووجود الليزر في العيادة يعني أننا نستطيع استخدامه ضمن علاجك دون إحالتك إلى مكان آخر في كثير من إجراءات الأنسجة الرخوة.

تتساءل إن كان العلاج بالليزر قد يفيدك؟ اسأل في زيارتك القادمة، أو احجز استشارة وسنتحدث عن ذلك.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "Does laser treatment hurt?", ar: "هل العلاج بالليزر مؤلم؟" },
        answer: {
          en: "Most procedures are done with local anaesthetic, so you shouldn't feel pain. You may feel warmth or light tapping. Afterwards, mild tenderness for a few days is common.",
          ar: "تتم معظم الإجراءات تحت التخدير الموضعي، فلا يُفترض أن تشعر بألم. قد تشعر بدفء أو نقر خفيف. ومن الشائع بعد ذلك الشعور بألم خفيف لبضعة أيام.",
        },
      },
      {
        question: { en: "Is laser dentistry safe?", ar: "هل طب الأسنان بالليزر آمن؟" },
        answer: {
          en: "Yes, when used by a trained dentist with the right settings. You'll wear protective glasses during treatment.",
          ar: "نعم، عندما يستخدمه طبيب مدرب بالإعدادات المناسبة. وسترتدي نظارات واقية أثناء العلاج.",
        },
      },
      {
        question: { en: "Will I need stitches?", ar: "هل سأحتاج إلى غرز؟" },
        answer: {
          en: "Often not, because the laser seals the tissue as it works. Larger procedures may still need a few.",
          ar: "غالباً لا، لأن الليزر يغلق النسيج أثناء عمله. لكن الإجراءات الأكبر قد تحتاج إلى بضع غرز.",
        },
      },
      {
        question: { en: "Can a laser treat gum disease on its own?", ar: "هل يستطيع الليزر علاج أمراض اللثة وحده؟" },
        answer: {
          en: "No. It's used alongside deep cleaning and good home care. Removing tartar and bacteria from the roots is still the main treatment.",
          ar: "لا. يُستخدم إلى جانب التنظيف العميق والعناية المنزلية الجيدة. وما زالت إزالة الجير والبكتيريا عن الجذور هي العلاج الأساسي.",
        },
      },
      {
        question: { en: "How long does healing take?", ar: "كم يستغرق الشفاء؟" },
        answer: {
          en: "Small areas often heal within one to two weeks. We'll give you aftercare advice for your procedure.",
          ar: "تلتئم المناطق الصغيرة غالباً خلال أسبوع إلى أسبوعين، وسنعطيك نصائح العناية المناسبة لإجرائك.",
        },
      },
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
      en: "Our in-house 3D printers turn your digital scans into physical models, surgical guides, retainers, guards and temporary restorations. Making these here means they're built from your exact scan and checked by your dentist before use. It also cuts out the wait for an outside lab for many everyday items.",
      ar: "تحوّل طابعاتنا ثلاثية الأبعاد داخل العيادة مسوحاتك الرقمية إلى نماذج فعلية وأدلة جراحية ومثبتات وواقيات وتركيبات مؤقتة. وصنعها هنا يعني أنها تُبنى من مسحك الدقيق ويتحقق منها طبيبك قبل الاستخدام، كما يختصر انتظار المختبر الخارجي في كثير من الأشياء اليومية.",
    },
    facts: [
      { label: { en: "Made from", ar: "تُصنع من" }, value: { en: "Your digital scan", ar: "مسحك الرقمي" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Models, surgical guides, retainers, temporaries", ar: "النماذج، الأدلة الجراحية، المثبتات، التركيبات المؤقتة" } },
      { label: { en: "Where", ar: "المكان" }, value: { en: "In our clinic", ar: "داخل عيادتنا" } },
      { label: { en: "Checked by", ar: "يتحقق منها" }, value: { en: "Your dentist", ar: "طبيبك" } },
    ],
    sections: [
      {
        heading: { en: "What our 3D printing lab is", ar: "ما هو مختبر الطباعة ثلاثية الأبعاد لدينا" },
        body: {
          en: `3D printing, also called additive manufacturing, builds an object layer by layer from a digital design. In dentistry, it lets us turn a scan of your teeth into something you can hold, fit and use.

It starts with a scan on our [intraoral 3D scanner](/technology/intraoral-3d-scanner), and sometimes a [CBCT 3D scan](/technology/cbct-3d-imaging) for surgical planning. That digital file is used to design the item you need. The design is then sent to one of our printers, which builds it from special dental resins in very thin layers.

After printing, each item is cleaned, cured and finished. Your dentist checks it before it's used in your mouth.

Having this in the clinic gives us more control over how things are made, and means many everyday items don't have to travel to and from an outside lab.`,
          ar: `الطباعة ثلاثية الأبعاد، وتُسمى أيضاً التصنيع بالإضافة، تبني الشيء طبقة فوق طبقة من تصميم رقمي. وفي طب الأسنان تتيح لنا تحويل مسح أسنانك إلى شيء يمكنك أن تمسكه وتجربه وتستخدمه.

تبدأ العملية بمسح على [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، وأحياناً بـ[التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) للتخطيط الجراحي. ويُستخدم هذا الملف الرقمي لتصميم ما تحتاجه، ثم يُرسل التصميم إلى إحدى طابعاتنا، فتبنيه من مواد راتنجية خاصة بطب الأسنان على طبقات رقيقة جداً.

بعد الطباعة يُنظّف كل منتج ويُصلّب ويُشطّب، ويتحقق منه طبيبك قبل استخدامه في فمك.

وجود ذلك داخل العيادة يمنحنا تحكماً أكبر في طريقة صنع الأشياء، ويعني أن كثيراً من الأشياء اليومية لا تحتاج إلى الذهاب إلى مختبر خارجي والعودة منه.`,
        },
      },
      {
        heading: { en: "What we print", ar: "ما الذي نطبعه" },
        body: {
          en: `These are the most common things we make in-house:

- **Study models:** exact copies of your teeth, used for planning, showing you your bite, or making other appliances.
- **Surgical guides:** custom templates that fit over your teeth and guide the position and angle of implants during surgery, following the plan made on your 3D scan. See [dental implants](/services/dental-implants).
- **Models for aligners and retainers:** printed models are used to form clear retainers and, in some cases, aligner trays. See [retainers](/services/retainers).
- **Night guards and splints:** made to fit your teeth closely. See [night guards](/services/night-guards).
- **Temporary crowns and bridges:** to protect prepared teeth while the final work is being made. See [dental crowns](/services/dental-crowns).
- **Trial smiles and mock-ups:** printed models of your planned smile, used to create a temporary version you can try in your mouth. See [digital smile design](/technology/digital-smile-design).
- **Custom trays:** for take-home [teeth whitening](/services/teeth-whitening) and other treatments.

Some final restorations, such as certain porcelain crowns and veneers, may be made by a specialist dental lab. We'll tell you where your work is being made.`,
          ar: `هذه أكثر الأشياء التي نصنعها داخل العيادة:

- **النماذج الدراسية:** نسخ دقيقة من أسنانك، تُستخدم في التخطيط، أو لنريك عضتك، أو لصنع أجهزة أخرى.
- **الأدلة الجراحية:** قوالب مخصصة تُركّب فوق أسنانك وتوجّه موضع الزرعات وزاويتها أثناء الجراحة، وفق الخطة المرسومة على تصويرك ثلاثي الأبعاد. اطلع على [زراعة الأسنان](/services/dental-implants).
- **نماذج للتقويم الشفاف والمثبتات:** تُستخدم النماذج المطبوعة لتشكيل المثبتات الشفافة، وفي بعض الحالات قوالب التقويم الشفاف. اطلع على [المثبتات](/services/retainers).
- **الواقيات الليلية والجبائر:** تُصنع لتلائم أسنانك بدقة. اطلع على [الواقي الليلي](/services/night-guards).
- **التيجان والجسور المؤقتة:** لحماية الأسنان المحضّرة أثناء صنع العمل النهائي. اطلع على [تيجان الأسنان](/services/dental-crowns).
- **الابتسامات التجريبية والنماذج:** نماذج مطبوعة لابتسامتك المخطط لها، تُستخدم لصنع نسخة مؤقتة تجربها في فمك. اطلع على [تصميم الابتسامة الرقمي](/technology/digital-smile-design).
- **القوالب المخصصة:** لـ[تبييض الأسنان](/services/teeth-whitening) في المنزل وعلاجات أخرى.

قد يصنع مختبر أسنان متخصص بعض الترميمات النهائية، مثل بعض تيجان البورسلين والقشور. وسنخبرك أين يُصنع عملك.`,
        },
      },
      {
        heading: { en: "Why in-house matters", ar: "لماذا يهم أن يكون داخل العيادة" },
        body: {
          en: `Printing in the clinic makes a practical difference in a few ways:

**Fit:** items are made straight from your digital scan, without a physical mould that can shrink, tear or distort. Your dentist can check the design on screen and adjust it before anything is printed.

**Speed:** many items can be ready sooner because there's no shipping to and from an outside lab. That can mean fewer days in a temporary, or a replacement retainer without a long wait.

**Control:** your dentist is involved at every step, from the scan to the design to the final check. If something needs changing, it can be changed and reprinted here.

**Consistency:** because your scans are stored digitally, we can reprint a model or guard if it's lost or damaged, without starting from scratch.

It also helps planning. For implant surgery, printing a guide from the 3D plan means the plan made on screen is the one carried out in your mouth.`,
          ar: `الطباعة داخل العيادة تصنع فرقاً عملياً في عدة نواحٍ:

**الملاءمة:** تُصنع الأشياء مباشرة من مسحك الرقمي، دون قالب فعلي قد ينكمش أو يتمزق أو يتشوه. ويستطيع طبيبك التحقق من التصميم على الشاشة وتعديله قبل طباعة أي شيء.

**السرعة:** يمكن أن تكون أشياء كثيرة جاهزة أسرع لعدم الحاجة إلى إرسالها إلى مختبر خارجي واستلامها منه. وقد يعني ذلك أياماً أقل مع تركيبة مؤقتة، أو مثبّتاً بديلاً دون انتظار طويل.

**التحكم:** يشارك طبيبك في كل خطوة، من المسح إلى التصميم إلى الفحص النهائي. وإذا احتاج شيء إلى تغيير، يمكن تغييره وإعادة طباعته هنا.

**الاتساق:** لأن مسوحاتك محفوظة رقمياً، نستطيع إعادة طباعة نموذج أو واقٍ إذا ضاع أو تلف، دون البدء من الصفر.

كما يساعد في التخطيط. ففي جراحة الزراعة، تعني طباعة الدليل من الخطة ثلاثية الأبعاد أن الخطة المرسومة على الشاشة هي نفسها التي تُنفذ في فمك.`,
        },
      },
      {
        heading: { en: "Who benefits", ar: "من يستفيد منه" },
        body: {
          en: `Most patients benefit from in-house printing at some point, often without noticing. Some examples:

- **Implant patients:** a printed surgical guide helps place implants according to the 3D plan.
- **Orthodontic patients:** retainers and models made from scans, with replacements easier to arrange. See [orthodontics](/services/orthodontics).
- **Smile design patients:** a printed model helps create the trial smile you wear before committing. See [smile designing](/services/smile-designing).
- **Crown and bridge patients:** temporary crowns made from your scan protect your teeth while the final work is made.
- **People who grind:** night guards made to fit closely.
- **Children:** some appliances for [early orthodontic treatment](/services/early-orthodontic-treatment) can start from printed models, which saves young patients from impression trays.

If you've lost a retainer or guard and we have your scan on file, getting a new one is often simpler.`,
          ar: `يستفيد معظم المرضى من الطباعة داخل العيادة في مرحلة ما، وغالباً دون أن يلاحظوا. ومن الأمثلة:

- **مرضى الزراعة:** يساعد الدليل الجراحي المطبوع على وضع الزرعات وفق الخطة ثلاثية الأبعاد.
- **مرضى التقويم:** مثبتات ونماذج تُصنع من المسوحات، مع سهولة أكبر في ترتيب البدائل. اطلع على [تقويم الأسنان](/services/orthodontics).
- **مرضى تصميم الابتسامة:** يساعد النموذج المطبوع في صنع الابتسامة التجريبية التي ترتديها قبل الالتزام. اطلع على [تصميم الابتسامة](/services/smile-designing).
- **مرضى التيجان والجسور:** تحمي التيجان المؤقتة المصنوعة من مسحك أسنانك أثناء صنع العمل النهائي.
- **من يصرون على أسنانهم:** واقيات ليلية تُصنع لتلائم أسنانهم بدقة.
- **الأطفال:** يمكن أن تبدأ بعض أجهزة [علاج التقويم المبكر](/services/early-orthodontic-treatment) من نماذج مطبوعة، مما يجنب المرضى الصغار قوالب الطبعات.

إذا فقدت مثبّتاً أو واقياً وكان مسحك محفوظاً لدينا، فغالباً ما يكون الحصول على بديل أبسط.`,
        },
      },
      {
        heading: { en: "How it works", ar: "كيف يعمل" },
        body: {
          en: `Here's what happens behind the scenes:

- **Scan:** we take a digital scan of your teeth in the chair, and a 3D X-ray if it's needed for surgical planning.
- **Design:** your dentist designs the item on screen, whether that's a model, a guide, a temporary crown or a guard.
- **Print:** the design is sent to the printer, which builds it layer by layer from dental resin. Depending on the item, printing can take anywhere from under an hour to a few hours.
- **Finish:** the printed item is washed, cured under special light to harden it fully, and trimmed and polished.
- **Check:** your dentist checks the fit on a model and then in your mouth, making small adjustments if needed.

For you, the experience is simple. You have a quick scan, and the next time you see us, your item is ready to try. In some cases, it may even be ready the same day.`,
          ar: `هذا ما يحدث خلف الكواليس:

- **المسح:** نأخذ مسحاً رقمياً لأسنانك على الكرسي، وأشعة ثلاثية الأبعاد إذا احتجنا إليها للتخطيط الجراحي.
- **التصميم:** يصمم طبيبك المنتج على الشاشة، سواء كان نموذجاً أو دليلاً أو تاجاً مؤقتاً أو واقياً.
- **الطباعة:** يُرسل التصميم إلى الطابعة، فتبنيه طبقة فوق طبقة من راتنج الأسنان. وحسب نوع المنتج، قد تستغرق الطباعة من أقل من ساعة إلى بضع ساعات.
- **التشطيب:** يُغسل المنتج المطبوع، ويُصلّب تحت ضوء خاص ليصبح صلباً تماماً، ثم يُشذّب ويُلمّع.
- **الفحص:** يتحقق طبيبك من الملاءمة على نموذج ثم في فمك، ويجري تعديلات صغيرة عند الحاجة.

بالنسبة لك، التجربة بسيطة. تخضع لمسح سريع، وفي زيارتك التالية يكون منتجك جاهزاً للتجربة، بل قد يكون جاهزاً في اليوم نفسه في بعض الحالات.`,
        },
      },
      {
        heading: { en: "Materials and safety", ar: "المواد والسلامة" },
        body: {
          en: `We use resins made specifically for dental use. Different resins are used for different jobs: firm resins for models and surgical guides, tough and slightly flexible resins for guards, and tooth-coloured resins for temporary crowns.

Each item is fully cured and finished after printing, so it's ready for use in the mouth. Surgical guides are disinfected before surgery.

Printed temporaries are designed to protect your teeth for a short time. They're not as strong as final crowns, so treat them gently, avoid very hard or sticky food, and let us know if one breaks or feels loose.

If you have any allergies or sensitivities to dental materials, tell us before treatment so we can choose suitable options.

Having a printing lab in the clinic is one part of how we try to make treatment more accurate and less of a hassle. If you'd like to see how it works, just ask at your next visit.`,
          ar: `نستخدم مواد راتنجية مصنوعة خصيصاً لطب الأسنان. وتُستخدم مواد مختلفة لمهام مختلفة: راتنجات صلبة للنماذج والأدلة الجراحية، وراتنجات متينة ومرنة قليلاً للواقيات، وراتنجات بلون الأسنان للتيجان المؤقتة.

يُصلّب كل منتج ويُشطّب بالكامل بعد الطباعة، فيكون جاهزاً للاستخدام في الفم. وتُعقّم الأدلة الجراحية قبل الجراحة.

صُممت التركيبات المؤقتة المطبوعة لحماية أسنانك لفترة قصيرة، وهي ليست بقوة التيجان النهائية، لذا تعامل معها بلطف، وتجنب الأطعمة الصلبة جداً أو اللزجة، وأخبرنا إذا انكسرت إحداها أو تخلخلت.

إذا كانت لديك أي حساسية تجاه مواد الأسنان، فأخبرنا قبل العلاج حتى نختار الخيارات المناسبة.

وجود مختبر للطباعة في العيادة جزء من سعينا لجعل العلاج أدق وأقل عناءً. وإذا أردت أن ترى كيف يعمل، فاسأل في زيارتك القادمة.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "What do you make in your 3D printing lab?", ar: "ماذا تصنعون في مختبر الطباعة ثلاثية الأبعاد؟" },
        answer: {
          en: "Mainly study models, surgical guides for implants, retainer and guard models, night guards, temporary crowns and trial smile models. Some final porcelain work may be made by a specialist lab.",
          ar: "نصنع أساساً النماذج الدراسية، والأدلة الجراحية للزراعة، ونماذج المثبتات والواقيات، والواقيات الليلية، والتيجان المؤقتة، ونماذج الابتسامة التجريبية. وقد يصنع مختبر متخصص بعض أعمال البورسلين النهائية.",
        },
      },
      {
        question: { en: "Does in-house printing make treatment faster?", ar: "هل تجعل الطباعة داخل العيادة العلاج أسرع؟" },
        answer: {
          en: "For many items, yes, because there's no shipping to and from an outside lab. Some items can be ready the same day.",
          ar: "في كثير من المنتجات نعم، لعدم الحاجة إلى الإرسال إلى مختبر خارجي والاستلام منه. وقد تكون بعض المنتجات جاهزة في اليوم نفسه.",
        },
      },
      {
        question: { en: "Are printed items safe to wear?", ar: "هل المنتجات المطبوعة آمنة للارتداء؟" },
        answer: {
          en: "Yes. We use resins made for dental use, and every item is fully cured, finished and checked by your dentist before it goes in your mouth.",
          ar: "نعم. نستخدم مواد راتنجية مخصصة لطب الأسنان، ويُصلّب كل منتج ويُشطّب ويتحقق منه طبيبك قبل وضعه في فمك.",
        },
      },
      {
        question: { en: "Can you reprint my retainer if I lose it?", ar: "هل يمكنكم إعادة طباعة مثبّتي إذا فقدته؟" },
        answer: {
          en: "If we have a recent scan and your teeth haven't moved, we can often make a new one from it. Otherwise we'll take a quick new scan.",
          ar: "إذا كان لدينا مسح حديث ولم تتحرك أسنانك، فغالباً نستطيع صنع مثبّت جديد منه. وإن لم يكن، فسنأخذ مسحاً جديداً سريعاً.",
        },
      },
      {
        question: { en: "Do I need to do anything differently?", ar: "هل يجب أن أفعل شيئاً مختلفاً؟" },
        answer: {
          en: "No. You just have a quick digital scan. The design and printing happen behind the scenes.",
          ar: "لا. كل ما تحتاجه هو مسح رقمي سريع، أما التصميم والطباعة فيتمان خلف الكواليس.",
        },
      },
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
      en: "Digital smile design lets you see your new smile before any treatment starts. We use photos, a short video and a 3D scan to design the shape, length and shade of your teeth on screen, then turn that design into a mock-up you can try in your mouth. It's the planning step behind veneers, Hollywood smiles and other cosmetic work.",
      ar: "يتيح لك تصميم الابتسامة الرقمي رؤية ابتسامتك الجديدة قبل بدء أي علاج. نستخدم الصور وفيديو قصيراً ومسحاً ثلاثي الأبعاد لتصميم شكل أسنانك وطولها ولونها على الشاشة، ثم نحوّل هذا التصميم إلى نموذج مؤقت تجربه في فمك. إنه خطوة التخطيط التي تسبق القشور وابتسامة هوليود والعلاجات التجميلية الأخرى.",
    },
    facts: [
      { label: { en: "Inputs", ar: "المدخلات" }, value: { en: "Photos, video, 3D scan", ar: "صور، فيديو، مسح ثلاثي الأبعاد" } },
      { label: { en: "Preview", ar: "المعاينة" }, value: { en: "On screen, then a trial smile", ar: "على الشاشة، ثم ابتسامة تجريبية" } },
      { label: { en: "Used for", ar: "يُستخدم في" }, value: { en: "Veneers, smile makeovers, aligners", ar: "القشور، تجميل الابتسامة، التقويم الشفاف" } },
      { label: { en: "Commitment", ar: "الالتزام" }, value: { en: "None until you approve", ar: "لا شيء قبل موافقتك" } },
    ],
    sections: [
      {
        heading: { en: "What digital smile design is", ar: "ما هو تصميم الابتسامة الرقمي" },
        body: {
          en: `Digital smile design is a way of planning cosmetic dental work around your face, using digital tools. Instead of deciding on tooth shapes in the chair and hoping they look right, we design your new smile first and show it to you.

The process combines three things:

- **Photos:** of your face and smile from different angles
- **Video:** a short clip of you talking and smiling naturally, so we can see how your lips and teeth move
- **3D scan:** a detailed model of your teeth from our [intraoral 3D scanner](/technology/intraoral-3d-scanner)

On our smile design workstation, these are brought together. Your dentist looks at your face shape, lip line, the midline of your face and how much tooth shows when you speak and laugh. From there, they design the shape, length, width and shade of each tooth.

The result is a plan that's built for your face, which you can see and change before any treatment begins.`,
          ar: `تصميم الابتسامة الرقمي طريقة للتخطيط للعلاجات التجميلية للأسنان حول ملامح وجهك باستخدام أدوات رقمية. فبدلاً من اختيار أشكال الأسنان على الكرسي على أمل أن تبدو مناسبة، نصمم ابتسامتك الجديدة أولاً ونعرضها عليك.

تجمع العملية بين ثلاثة عناصر:

- **الصور:** لوجهك وابتسامتك من زوايا مختلفة
- **الفيديو:** مقطع قصير لك وأنت تتحدث وتبتسم بشكل طبيعي، حتى نرى حركة شفتيك وأسنانك
- **المسح ثلاثي الأبعاد:** نموذج دقيق لأسنانك من [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) لدينا

على محطة تصميم الابتسامة لدينا تُجمع هذه العناصر معاً. ينظر طبيبك إلى شكل وجهك وخط شفتيك ومنتصف وجهك ومقدار ما يظهر من أسنانك عند الكلام والضحك، ثم يصمم شكل كل سن وطولها وعرضها ولونها.

والنتيجة خطة مبنية لوجهك أنت، يمكنك رؤيتها وتغييرها قبل بدء أي علاج.`,
        },
      },
      {
        heading: { en: "How it works: photos to trial smile", ar: "كيف يعمل: من الصور إلى الابتسامة التجريبية" },
        body: {
          en: `Here's how a smile design usually goes:

- **Consultation:** we talk about what you like and don't like about your smile. Bringing photos of smiles you like helps.
- **Records:** we take photos, a short video and a 3D scan. It takes around 20 to 30 minutes and is completely painless.
- **Design:** your dentist designs your new smile on screen, tooth by tooth, using your face as the guide.
- **Review:** we show you the design on your own photos, so you can see how it might look. You can ask for changes, like slightly longer teeth or a softer shade.
- **Mock-up:** the approved design is turned into a model, often printed in our [3D printing lab](/technology/3d-printing-lab). From that model, we make a temporary mock-up that sits over your teeth.
- **Trial smile:** you wear the mock-up in the clinic. Look in the mirror, smile, talk, take photos and show family if you like. If anything needs adjusting, we go back to the design.

Only when you're happy with the trial smile do we start any treatment. The final veneers, crowns or bonding are then made to match the design you approved.`,
          ar: `هكذا يسير تصميم الابتسامة عادةً:

- **الاستشارة:** نتحدث عما يعجبك وما لا يعجبك في ابتسامتك. ومن المفيد إحضار صور لابتسامات تعجبك.
- **السجلات:** نلتقط الصور والفيديو القصير ونأخذ المسح ثلاثي الأبعاد. يستغرق ذلك نحو ٢٠ إلى ٣٠ دقيقة دون أي ألم.
- **التصميم:** يصمم طبيبك ابتسامتك الجديدة على الشاشة، سناً بسن، مستعيناً بملامح وجهك.
- **المراجعة:** نعرض عليك التصميم على صورك أنت، حتى ترى كيف قد تبدو. ويمكنك طلب تغييرات، مثل أسنان أطول قليلاً أو لون أهدأ.
- **النموذج:** يتحول التصميم المعتمد إلى نموذج، يُطبع غالباً في [مختبر الطباعة ثلاثية الأبعاد](/technology/3d-printing-lab) لدينا. ومن هذا النموذج نصنع نموذجاً مؤقتاً يُوضع فوق أسنانك.
- **الابتسامة التجريبية:** ترتدي النموذج المؤقت في العيادة. انظر في المرآة، وابتسم، وتحدث، والتقط الصور، وأرِها لعائلتك إن أردت. وإذا احتاج شيء إلى تعديل، نعود إلى التصميم.

لا نبدأ أي علاج إلا بعد أن تكون راضياً عن الابتسامة التجريبية. ثم تُصنع القشور أو التيجان أو الترميمات النهائية لتطابق التصميم الذي وافقت عليه.`,
        },
      },
      {
        heading: { en: "Who it's for", ar: "لمن يناسب" },
        body: {
          en: `Digital smile design is useful for anyone planning a visible change to their smile, especially when several teeth are involved.

It's a good fit if you:

- Are considering [porcelain veneers](/services/porcelain-veneers) or a [Hollywood smile](/services/hollywood-smile)
- Want to change the shape, length or shade of your front teeth
- Have a gummy or uneven smile and want to see how [gum contouring](/services/gum-contouring) could help
- Are thinking about [clear aligners](/services/clear-aligners) and want to see how your teeth could line up, alone or before veneers
- Have had cosmetic work before that didn't look natural, and want to plan more carefully this time
- Find it hard to picture a result from a description alone

It's especially helpful if you're nervous about committing to a permanent change. Seeing and wearing the design first takes a lot of the uncertainty away.

For a single small repair, like one chipped tooth, a full digital design may not be needed. We'll suggest what makes sense for your case.`,
          ar: `يفيد تصميم الابتسامة الرقمي كل من يخطط لتغيير ظاهر في ابتسامته، خاصة عندما يشمل عدة أسنان.

إنه مناسب لك إذا كنت:

- تفكر في [قشور البورسلين](/services/porcelain-veneers) أو [ابتسامة هوليود](/services/hollywood-smile)
- تريد تغيير شكل أسنانك الأمامية أو طولها أو لونها
- لديك ابتسامة لثوية أو غير متوازنة وتريد أن ترى كيف يمكن أن يساعد [تشكيل اللثة](/services/gum-contouring)
- تفكر في [التقويم الشفاف](/services/clear-aligners) وتريد أن ترى كيف يمكن أن تصطف أسنانك، وحده أو قبل القشور
- خضعت لعلاج تجميلي سابق لم يبدُ طبيعياً، وتريد التخطيط بعناية أكبر هذه المرة
- تجد صعوبة في تخيل النتيجة من الوصف وحده

ويفيد بشكل خاص إذا كنت متردداً في الالتزام بتغيير دائم. فرؤية التصميم وارتداؤه أولاً يزيل كثيراً من الحيرة.

أما لإصلاح صغير واحد، مثل سن مكسورة، فقد لا تحتاج إلى تصميم رقمي كامل، وسنقترح ما يناسب حالتك.`,
        },
      },
      {
        heading: { en: "How it links to veneers, aligners and other treatment", ar: "علاقته بالقشور والتقويم الشفاف والعلاجات الأخرى" },
        body: {
          en: `Digital smile design is the plan that guides the treatment that follows.

**With veneers and crowns:** the design sets the exact shape and length of each tooth. Your dentist uses the approved mock-up as a guide when preparing your teeth, which helps keep preparation to the minimum your case needs. The lab, or our own team for some items, then makes the final porcelain to match.

**With aligners:** sometimes the design shows that straightening the teeth first would give a better result and mean less tooth needs to be prepared for veneers, or none at all. In that case, we can plan aligner treatment first and design the final cosmetic step around the new position.

**With gum contouring:** if the gum line is uneven, the design shows where it should sit. The gums are reshaped first, then the teeth are built to match.

**With whitening and bonding:** the design helps decide whether whitening, [tooth bonding](/services/tooth-bonding) or veneers will get you the look you want, starting with the least invasive option.

The full plan, with every step, is part of [smile designing](/services/smile-designing) at Zaytoon.`,
          ar: `تصميم الابتسامة الرقمي هو الخطة التي توجّه العلاج الذي يليه.

**مع القشور والتيجان:** يحدد التصميم الشكل والطول الدقيقين لكل سن. ويستخدم طبيبك النموذج المعتمد دليلاً عند تحضير أسنانك، مما يساعد على أن يقتصر التحضير على ما هو ضروري فعلاً. ثم يصنع المختبر، أو فريقنا لبعض المنتجات، البورسلين النهائي ليطابق التصميم.

**مع التقويم الشفاف:** يُظهر التصميم أحياناً أن تعديل الأسنان أولاً سيعطي نتيجة أفضل، ويعني تحضيراً أقل للأسنان من أجل القشور، أو عدم الحاجة إليه أصلاً. وفي هذه الحالة يمكننا التخطيط للتقويم الشفاف أولاً، ثم تصميم الخطوة التجميلية النهائية حول الوضع الجديد.

**مع تشكيل اللثة:** إذا كان خط اللثة غير متساوٍ، يُظهر التصميم المكان الذي يجب أن تكون فيه. فتُعاد تشكيل اللثة أولاً، ثم تُبنى الأسنان لتتناسق معها.

**مع التبييض والترميم التجميلي:** يساعد التصميم على تحديد ما إذا كان التبييض أو [الترميم التجميلي](/services/tooth-bonding) أو القشور ستحقق لك المظهر الذي تريده، بدءاً بالخيار الأقل تدخلاً.

الخطة الكاملة بكل خطواتها جزء من [تصميم الابتسامة](/services/smile-designing) في زيتون.`,
        },
      },
      {
        heading: { en: "What it can and can't show", ar: "ما الذي يمكن أن يُظهره وما لا يمكنه" },
        body: {
          en: `A digital design and trial smile give you a very good idea of the final result, but it helps to know their limits:

- **The mock-up is made from a temporary material:** it's a resin, so it won't have the exact translucency and shine of finished porcelain. The final result usually looks more natural.
- **Shade can look different on screen:** screens vary, so we always confirm the shade in person, in natural light, with shade samples.
- **The mock-up sits over your teeth:** it can feel slightly bulky, and it may make your teeth look a touch larger than the final result, depending on your case.
- **It can't change what's underneath:** if your bite, gums or tooth health need treatment, the design will show that, but those problems still need fixing first.
- **It's not a guarantee:** the design shows what we're aiming for. Your dentist will be honest about what's achievable for your teeth.

These are small points, and most patients find the trial smile hugely helpful for deciding with confidence.`,
          ar: `يمنحك التصميم الرقمي والابتسامة التجريبية فكرة جيدة جداً عن النتيجة النهائية، لكن من المفيد أن تعرف حدودهما:

- **النموذج المؤقت مصنوع من مادة مؤقتة:** فهو من الراتنج، فلن تكون له شفافية البورسلين النهائي ولمعانه بالضبط. وتبدو النتيجة النهائية عادةً أكثر طبيعية.
- **قد يبدو اللون مختلفاً على الشاشة:** تختلف الشاشات، لذا نؤكد اللون دائماً بشكل مباشر تحت ضوء طبيعي ومع عينات الألوان.
- **النموذج يُوضع فوق أسنانك:** فقد تشعر بأنه أكبر قليلاً، وقد يجعل أسنانك تبدو أكبر بعض الشيء من النتيجة النهائية، حسب حالتك.
- **لا يستطيع تغيير ما تحته:** إذا كانت عضتك أو لثتك أو صحة أسنانك تحتاج إلى علاج، فسيُظهر التصميم ذلك، لكن هذه المشكلات تحتاج إلى علاج أولاً.
- **ليس ضماناً:** يُظهر التصميم ما نسعى إليه، وسيكون طبيبك صريحاً بشأن ما يمكن تحقيقه لأسنانك.

هذه نقاط صغيرة، ويجد معظم المرضى أن الابتسامة التجريبية تساعدهم كثيراً على اتخاذ القرار بثقة.`,
        },
      },
      {
        heading: { en: "Why it matters for your treatment", ar: "لماذا يهم ذلك لعلاجك" },
        body: {
          en: `Cosmetic dental work is personal, and much of it is permanent. Digital smile design gives you a say in how your new smile looks before any tooth is touched.

It helps avoid the results people worry about most: teeth that look too white, too big, too flat or simply not like them. Because the design is built around your face and tested in your mouth, the final result is much more likely to feel like your own smile.

It also helps your dentist plan precisely. A clear design means more careful preparation and fewer surprises along the way.

Curious what your smile could look like? Book a [smile designing](/services/smile-designing) consultation and we'll start with a design you can see and try.`,
          ar: `العلاج التجميلي للأسنان أمر شخصي، وكثير منه دائم. ويمنحك تصميم الابتسامة الرقمي رأياً في شكل ابتسامتك الجديدة قبل أن نلمس أي سن.

ويساعد على تجنب النتائج التي يقلق منها الناس أكثر من غيرها: أسنان شديدة البياض أو كبيرة أو مسطحة أو ببساطة لا تشبههم. ولأن التصميم يُبنى حول وجهك ويُختبر في فمك، فمن المرجح أكثر بكثير أن تشعر بأن النتيجة النهائية هي ابتسامتك أنت.

كما يساعد طبيبك على التخطيط بدقة. فالتصميم الواضح يعني تحضيراً أكثر عناية ومفاجآت أقل خلال الطريق.

تتساءل كيف يمكن أن تبدو ابتسامتك؟ احجز استشارة [تصميم الابتسامة](/services/smile-designing) وسنبدأ بتصميم يمكنك رؤيته وتجربته.`,
        },
      },
    ],
    faqs: [
      {
        question: { en: "Can I really see my smile before treatment?", ar: "هل يمكنني فعلاً رؤية ابتسامتي قبل العلاج؟" },
        answer: {
          en: "Yes. You'll see the design on your own photos, then wear a trial mock-up in your mouth. Nothing permanent happens until you approve it.",
          ar: "نعم. سترى التصميم على صورك أنت، ثم ترتدي نموذجاً تجريبياً في فمك. ولا يحدث أي شيء دائم قبل موافقتك.",
        },
      },
      {
        question: { en: "Does it hurt?", ar: "هل هو مؤلم؟" },
        answer: {
          en: "No. Photos, video and a 3D scan are completely painless, and the trial mock-up simply sits over your teeth without any drilling.",
          ar: "لا. الصور والفيديو والمسح ثلاثي الأبعاد لا تسبب أي ألم، والنموذج التجريبي يُوضع فوق أسنانك دون أي حفر.",
        },
      },
      {
        question: { en: "Can I change the design?", ar: "هل يمكنني تغيير التصميم؟" },
        answer: {
          en: "Yes. If you'd like teeth a little longer, shorter, softer in shape or a different shade, we adjust the design and you can try it again.",
          ar: "نعم. إذا أردت أسناناً أطول قليلاً أو أقصر أو بشكل أنعم أو بلون مختلف، فسنعدّل التصميم ويمكنك تجربته مجدداً.",
        },
      },
      {
        question: { en: "Will the final result look exactly like the mock-up?", ar: "هل ستبدو النتيجة النهائية مثل النموذج تماماً؟" },
        answer: {
          en: "Very close in shape and length. The final porcelain usually looks more natural than the temporary mock-up, with better translucency and shine.",
          ar: "قريبة جداً في الشكل والطول. ويبدو البورسلين النهائي عادةً أكثر طبيعية من النموذج المؤقت، بشفافية ولمعان أفضل.",
        },
      },
      {
        question: { en: "Do I have to go ahead with treatment after the design?", ar: "هل يجب أن أمضي في العلاج بعد التصميم؟" },
        answer: {
          en: "No. The design helps you decide. You can take your time, think it over and ask as many questions as you like.",
          ar: "لا. يساعدك التصميم على اتخاذ القرار. ويمكنك أن تأخذ وقتك، وتفكر، وتسأل ما شئت من الأسئلة.",
        },
      },
    ],
  },
];
