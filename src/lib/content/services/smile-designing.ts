import type { LongFormContent } from "./types";

/**
 * Long-form content for the Smile Designing service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const smileDesigningContent: LongFormContent = {
  summary: {
    en: "Smile designing is a plan for changing how your smile looks, built around your face and the way you smile. We use photos, a video and a 3D scan to design the result first, then you try a mock-up in your mouth before any tooth is touched. The plan might include whitening, veneers, bonding, gum shaping or aligners, depending on what you need.",
    ar: "تصميم الابتسامة خطة لتغيير شكل ابتسامتك، تُبنى حول ملامح وجهك وطريقة ابتسامك. نستخدم الصور والفيديو والمسح ثلاثي الأبعاد لتصميم النتيجة أولاً، ثم تجرّب نموذجاً مؤقتاً في فمك قبل أن نلمس أي سن. قد تشمل الخطة التبييض أو القشور أو الترميم التجميلي أو تشكيل اللثة أو التقويم الشفاف، حسب ما تحتاجه.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "2 to 4 weeks for most plans", ar: "من أسبوعين إلى ٤ أسابيع لمعظم الخطط" },
    },
    {
      label: { en: "Preview", ar: "المعاينة" },
      value: { en: "Digital design and trial smile", ar: "تصميم رقمي وابتسامة تجريبية" },
    },
    {
      label: { en: "Options", ar: "الخيارات" },
      value: {
        en: "Whitening, veneers, bonding, gum shaping",
        ar: "تبييض، قشور، ترميم تجميلي، تشكيل اللثة",
      },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: {
        en: "Shape, colour and proportion changes",
        ar: "تعديل الشكل واللون والتناسق",
      },
    },
  ],
  sections: [
    {
      heading: {
        en: "What smile designing means",
        ar: "ما المقصود بتصميم الابتسامة",
      },
      body: {
        en: `Smile designing is the planning stage behind cosmetic dental work. Before we change the shape, length or colour of a single tooth, we work out what suits your face: your lip line, how much tooth shows when you talk and laugh, the width of your smile and the tone of your skin.

The idea is simple. A smile should look like it belongs to you. Teeth that are too white, too long or too even can look fake, even if each tooth is perfect on its own. Good design balances the teeth with the rest of your face.

At Zaytoon, the planning happens on our [digital smile design](/technology/digital-smile-design) system. We take photos and a short video of you talking and smiling, scan your teeth in 3D, and design the new smile on screen. Then we turn that design into a trial smile you can wear in your mouth and see in the mirror.

Only once you're happy with that preview do we start any treatment.`,
        ar: `تصميم الابتسامة هو مرحلة التخطيط التي تسبق أي علاج تجميلي للأسنان. قبل أن نغير شكل أي سن أو طولها أو لونها، ندرس ما يناسب وجهك: خط الشفاه، ومقدار ما يظهر من الأسنان عند الكلام والضحك، وعرض الابتسامة، ولون البشرة.

الفكرة بسيطة: يجب أن تبدو الابتسامة وكأنها لك. الأسنان البيضاء جداً أو الطويلة جداً أو المتساوية أكثر من اللازم قد تبدو مصطنعة، حتى لو كانت كل سن مثالية وحدها. التصميم الجيد يوازن بين الأسنان وبقية ملامح الوجه.

في زيتون يتم التخطيط على نظام [تصميم الابتسامة الرقمي](/technology/digital-smile-design). نلتقط صوراً وفيديو قصيراً لك وأنت تتحدث وتبتسم، ونمسح أسنانك بتقنية ثلاثية الأبعاد، ونصمم الابتسامة الجديدة على الشاشة. بعدها نحوّل هذا التصميم إلى ابتسامة تجريبية ترتديها في فمك وتراها في المرآة.

ولا نبدأ أي علاج إلا بعد أن تكون راضياً عن هذه المعاينة.`,
      },
    },
    {
      heading: {
        en: "What it can change",
        ar: "ما الذي يمكن تغييره",
      },
      body: {
        en: `People come to us for smile design for all sorts of reasons. These are the most common:

- **Colour:** teeth that are yellow, grey or stained, or one darker tooth that stands out
- **Shape and size:** teeth that are short, worn down, pointed or uneven in length
- **Chips and cracks:** small damage on the front teeth
- **Gaps:** spaces between teeth that you'd like closed
- **Slightly crooked teeth:** minor overlaps or rotations
- **A gummy smile:** a lot of gum showing above the teeth, or an uneven gum line
- **Old cosmetic work:** fillings, crowns or veneers that have discoloured or no longer match

Signs smile design might help you:

- You smile with your mouth closed in photos
- You notice your teeth before anything else when you look in the mirror
- Whitening alone hasn't given you the look you want
- You've had cosmetic work before and it doesn't look natural

Smile design is about looks, but it starts with health. If there's decay, gum disease or a bite problem, we'll deal with that first so the new smile lasts.`,
        ar: `يأتي إلينا الناس لتصميم الابتسامة لأسباب كثيرة. هذه أكثرها شيوعاً:

- **اللون:** أسنان صفراء أو رمادية أو مصطبغة، أو سن واحدة أغمق من غيرها
- **الشكل والحجم:** أسنان قصيرة أو متآكلة أو مدببة أو غير متساوية في الطول
- **الكسور والتشققات:** أضرار صغيرة في الأسنان الأمامية
- **الفراغات:** مسافات بين الأسنان تريد إغلاقها
- **اعوجاج بسيط:** تراكب أو دوران خفيف في الأسنان
- **الابتسامة اللثوية:** ظهور مساحة كبيرة من اللثة فوق الأسنان، أو خط لثة غير متساوٍ
- **أعمال تجميلية قديمة:** حشوات أو تيجان أو قشور تغير لونها أو لم تعد متناسقة

علامات تدل على أن تصميم الابتسامة قد يفيدك:

- تبتسم وفمك مغلق في الصور
- تلاحظ أسنانك قبل أي شيء آخر عندما تنظر في المرآة
- لم يمنحك التبييض وحده الشكل الذي تريده
- أجريت علاجاً تجميلياً من قبل ولا يبدو طبيعياً

تصميم الابتسامة يهتم بالمظهر، لكنه يبدأ بالصحة. إذا كان هناك تسوس أو مرض في اللثة أو مشكلة في العضّة، فسنعالجها أولاً حتى تدوم الابتسامة الجديدة.`,
      },
    },
    {
      heading: {
        en: "Who it's for",
        ar: "لمن يناسب تصميم الابتسامة",
      },
      body: {
        en: `Smile design suits adults who want to change how their smile looks and have healthy teeth and gums to build on.

**Age:** most cosmetic work is best done once your adult teeth and gums have fully settled, usually from the late teens onwards. Treatments like veneers change tooth structure, so we take extra care with younger patients and often suggest gentler options first.

**Big events:** many people plan a new smile before a wedding or a big occasion. Tell us your date early. Some plans take a few weeks, and if aligners or gum treatment are needed first, it can take longer.

**Realistic goals:** the best results come when you're clear on what bothers you. Bring photos of smiles you like, and also ones you don't. It helps us understand your taste.

Smile design might not be the right first step if you:

- Grind or clench your teeth heavily, without protection
- Have untreated decay or gum disease
- Have a bite problem that would put extra strain on new veneers

None of these rules you out for good. They just need sorting first, and we'll build that into your plan.`,
        ar: `يناسب تصميم الابتسامة البالغين الذين يريدون تغيير شكل ابتسامتهم ولديهم أسنان ولثة سليمة يمكن البناء عليها.

**العمر:** يُفضّل إجراء معظم العلاجات التجميلية بعد أن تستقر الأسنان الدائمة واللثة تماماً، عادةً من أواخر سن المراهقة فما بعد. بعض العلاجات مثل القشور تغير بنية السن، لذا نحرص أكثر مع المرضى الأصغر سناً ونقترح غالباً خيارات ألطف أولاً.

**المناسبات الكبيرة:** يخطط كثيرون لابتسامة جديدة قبل الزفاف أو مناسبة مهمة. أخبرنا بموعدك مبكراً، فبعض الخطط تستغرق بضعة أسابيع، وقد تطول المدة إذا احتجت إلى تقويم شفاف أو علاج للثة أولاً.

**أهداف واقعية:** تأتي أفضل النتائج عندما تكون واضحاً بشأن ما يزعجك. أحضر صوراً لابتسامات تعجبك، وأخرى لا تعجبك، فهذا يساعدنا على فهم ذوقك.

قد لا يكون تصميم الابتسامة الخطوة الأولى المناسبة إذا كنت:

- تصر على أسنانك أو تضغط عليها بشدة دون حماية
- لديك تسوس أو مرض لثة غير معالج
- لديك مشكلة في العضّة قد تضع ضغطاً إضافياً على القشور الجديدة

لا يمنعك أي من هذه نهائياً، بل تحتاج إلى معالجة أولاً، وسندرج ذلك في خطتك.`,
      },
    },
    {
      heading: {
        en: "Treatments that can be part of your plan",
        ar: "العلاجات التي قد تشملها خطتك",
      },
      body: {
        en: `A smile design plan usually combines a few treatments. We always start with the least invasive option that gets you the result.

**Teeth whitening:** lightens your natural teeth. It's often done first, so any veneers or bonding can be matched to your new shade. See [teeth whitening](/services/teeth-whitening).

**Tooth bonding:** tooth-coloured resin added to reshape, lengthen or repair teeth. It's quick and usually needs no drilling. See [tooth bonding](/services/tooth-bonding).

**Porcelain veneers:** thin shells of ceramic bonded to the front of the teeth. They change colour, shape and length in one go and resist staining well. See [porcelain veneers](/services/porcelain-veneers).

**Gum contouring:** reshaping the gum line so teeth look more even, or to reduce a gummy smile. See [gum contouring](/services/gum-contouring).

**Clear aligners:** lining teeth up first can mean less tooth needs to be removed for veneers, or none at all. See [clear aligners](/services/clear-aligners).

**Crowns:** for teeth that are heavily filled or weak, a crown can protect the tooth and improve how it looks.

We'll explain which mix suits you, what each part costs, and the trade-offs, so you can choose with your eyes open.`,
        ar: `تجمع خطة تصميم الابتسامة عادةً بين عدة علاجات، ونبدأ دائماً بالخيار الأقل تدخلاً الذي يحقق النتيجة.

**تبييض الأسنان:** يفتّح لون أسنانك الطبيعية. يتم غالباً في البداية حتى تُطابق القشور أو الترميمات اللون الجديد. اطلع على [تبييض الأسنان](/services/teeth-whitening).

**الترميم التجميلي (البوندينج):** مادة راتنجية بلون الأسنان تُضاف لتعديل شكل السن أو إطالتها أو إصلاحها. إجراء سريع لا يحتاج إلى حفر غالباً. اطلع على [الترميم التجميلي](/services/tooth-bonding).

**قشور البورسلين:** طبقات خزفية رقيقة تُلصق على واجهة الأسنان. تغير اللون والشكل والطول دفعة واحدة وتقاوم التصبغ جيداً. اطلع على [قشور البورسلين](/services/porcelain-veneers).

**تشكيل اللثة:** إعادة تشكيل خط اللثة لتبدو الأسنان متناسقة أكثر، أو لتقليل الابتسامة اللثوية. اطلع على [تشكيل اللثة](/services/gum-contouring).

**التقويم الشفاف:** ترتيب الأسنان أولاً قد يعني الحاجة إلى إزالة جزء أقل من السن للقشور، أو عدم الحاجة إلى ذلك أصلاً. اطلع على [التقويم الشفاف](/services/clear-aligners).

**التيجان:** للأسنان كثيرة الحشوات أو الضعيفة، يحمي التاج السن ويحسن مظهرها.

سنشرح لك المزيج المناسب لك، وتكلفة كل جزء، والمزايا والعيوب، حتى تختار وأنت على بينة.`,
      },
    },
    {
      heading: {
        en: "How the process works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's how a typical smile design goes:

- **Consultation:** we talk about what you'd like to change and check your teeth, gums and bite.
- **Photos, video and scan:** we take smile photos, a short video and a 3D scan with our [intraoral scanner](/technology/intraoral-3d-scanner). These let us study your smile in motion, not just in a still picture.
- **Digital design:** our dentists design the new smile on screen, tooth by tooth, around your face.
- **Trial smile:** we place a temporary mock-up over your teeth so you can see and feel the design. Smile, talk, take photos. If you'd like something changed, we adjust the design.
- **Treatment:** once you approve, we carry out the plan. For bonding or whitening that can be a single visit or two. For veneers, it's usually two to three visits.
- **Final check:** we review the bite, polish everything and make sure you're happy.

Most plans take 2 to 4 weeks from design to finish. If aligners or gum work come first, it'll take longer, and we'll map out the full timeline at the start.`,
        ar: `هكذا يسير تصميم الابتسامة عادةً:

- **الاستشارة:** نتحدث عما تريد تغييره، ونفحص أسنانك ولثتك وعضتك.
- **الصور والفيديو والمسح:** نلتقط صوراً لابتسامتك وفيديو قصيراً، ونأخذ مسحاً ثلاثي الأبعاد بـ[الماسح الفموي](/technology/intraoral-3d-scanner). يتيح لنا ذلك دراسة ابتسامتك وهي في حركة، وليس في صورة ثابتة فقط.
- **التصميم الرقمي:** يصمم أطباؤنا الابتسامة الجديدة على الشاشة، سناً بسن، بما يتناسب مع وجهك.
- **الابتسامة التجريبية:** نضع نموذجاً مؤقتاً فوق أسنانك لترى التصميم وتشعر به. ابتسم وتحدث والتقط الصور، وإذا أردت تغيير شيء فسنعدّل التصميم.
- **العلاج:** بعد موافقتك ننفذ الخطة. قد يحتاج الترميم التجميلي أو التبييض إلى زيارة أو زيارتين، أما القشور فتحتاج عادةً إلى زيارتين أو ثلاث.
- **الفحص النهائي:** نراجع العضّة ونلمّع كل شيء ونتأكد من رضاك.

تستغرق معظم الخطط من أسبوعين إلى ٤ أسابيع من التصميم حتى النهاية. وإذا احتجت إلى تقويم شفاف أو علاج للثة أولاً فستطول المدة، وسنوضح لك الجدول الكامل منذ البداية.`,
      },
    },
    {
      heading: {
        en: "Looking after your new smile, and why Zaytoon",
        ar: "العناية بابتسامتك الجديدة، ولماذا زيتون",
      },
      body: {
        en: `Cosmetic work lasts longest when you treat it well. A few simple habits go a long way:

- Brush twice a day with a non-abrasive toothpaste and clean between your teeth daily
- Go easy on coffee, tea and smoking, which stain natural teeth and the edges of bonding
- Don't bite hard things like ice, pens or bottle caps with your front teeth
- Wear a [night guard](/services/night-guards) if you grind your teeth
- Keep up your regular check-ups and cleanings so we can spot small issues early

Bonding may need touching up every few years, and whitening fades slowly over time. Veneers last longer but aren't forever. We'll tell you what to expect from each part of your plan.

People choose Zaytoon for smile design because they get to see the result before committing. The design is built around your face, you wear a trial version first, and our dentists will steer you toward the gentlest way to get there.

Curious what your smile could look like? Book a consultation and we'll start with a design.`,
        ar: `تدوم الأعمال التجميلية أطول عندما تعتني بها جيداً. بعض العادات البسيطة تصنع فرقاً كبيراً:

- نظّف أسنانك مرتين يومياً بمعجون غير خشن، ونظّف ما بين الأسنان يومياً
- قلّل من القهوة والشاي والتدخين، فهي تصبغ الأسنان الطبيعية وحواف الترميمات
- لا تقضم الأشياء الصلبة مثل الثلج أو الأقلام أو أغطية الزجاجات بأسنانك الأمامية
- ارتدِ [واقي الأسنان الليلي](/services/night-guards) إذا كنت تصر على أسنانك
- التزم بالفحوصات والتنظيف الدوري حتى نكتشف المشكلات الصغيرة مبكراً

قد يحتاج الترميم التجميلي إلى تجديد كل بضع سنوات، ويخف أثر التبييض تدريجياً مع الوقت. تدوم القشور أطول لكنها ليست دائمة. سنخبرك بما تتوقعه من كل جزء في خطتك.

يختار الناس زيتون لتصميم الابتسامة لأنهم يرون النتيجة قبل أن يلتزموا. يُبنى التصميم حول وجهك، وترتدي نسخة تجريبية أولاً، ويوجهك أطباؤنا إلى ألطف طريقة للوصول إلى النتيجة.

هل تتساءل كيف يمكن أن تبدو ابتسامتك؟ احجز استشارتك وسنبدأ بالتصميم.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Will my new smile look fake?", ar: "هل ستبدو ابتسامتي الجديدة مصطنعة؟" },
      answer: {
        en: "Not if it's designed around your face. That's the point of the trial smile: you see the shape, length and shade in your own mouth and can ask for changes before anything is final.",
        ar: "ليس إذا صُممت حول ملامح وجهك. هذا هو الهدف من الابتسامة التجريبية: ترى الشكل والطول واللون في فمك أنت، ويمكنك طلب تعديلات قبل أن يصبح أي شيء نهائياً.",
      },
    },
    {
      question: { en: "Do I need veneers to get a new smile?", ar: "هل أحتاج إلى قشور للحصول على ابتسامة جديدة؟" },
      answer: {
        en: "Not always. Many people get the change they want with whitening, bonding or aligners. We'll suggest the least invasive mix that gets you the result.",
        ar: "ليس دائماً. يحصل كثيرون على التغيير الذي يريدونه بالتبييض أو الترميم التجميلي أو التقويم الشفاف. سنقترح المزيج الأقل تدخلاً الذي يحقق النتيجة.",
      },
    },
    {
      question: { en: "Is smile designing painful?", ar: "هل تصميم الابتسامة مؤلم؟" },
      answer: {
        en: "The design and trial stages involve no pain at all. Treatments like veneers are done with local anaesthetic, and most people describe them as comfortable.",
        ar: "مراحل التصميم والتجربة لا تسبب أي ألم. أما العلاجات مثل القشور فتتم تحت التخدير الموضعي، ويصفها معظم المرضى بأنها مريحة.",
      },
    },
    {
      question: { en: "Can I see the result before I agree?", ar: "هل يمكنني رؤية النتيجة قبل الموافقة؟" },
      answer: {
        en: "Yes. You'll see the digital design on screen, then wear a trial mock-up in your mouth. We only start treatment once you're happy with it.",
        ar: "نعم. سترى التصميم الرقمي على الشاشة، ثم ترتدي نموذجاً تجريبياً في فمك. ولا نبدأ العلاج إلا بعد أن تكون راضياً عنه.",
      },
    },
    {
      question: { en: "How much does smile design cost?", ar: "كم تكلفة تصميم الابتسامة؟" },
      answer: {
        en: "It depends on which treatments are in your plan and how many teeth are involved. You'll get an itemised price with your design before you decide.",
        ar: "تعتمد التكلفة على العلاجات التي تشملها خطتك وعدد الأسنان المعنية. ستحصل على سعر مفصّل مع التصميم قبل أن تقرر.",
      },
    },
  ],
};
