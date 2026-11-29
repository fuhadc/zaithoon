import type { LongFormContent } from "./types";

/**
 * Long-form content for the Metal Braces service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const metalBracesContent: LongFormContent = {
  summary: {
    en: "Metal braces use small brackets and a wire to move your teeth into place. They're fixed, so they work around the clock, and they handle everything from mild crowding to complex bite problems. Treatment is planned and overseen by our orthodontist, Dr. Nishad Methar, and usually takes 12 to 24 months.",
    ar: "يستخدم التقويم المعدني حاصرات صغيرة وسلكاً لتحريك أسنانك إلى أماكنها. وبما أنه ثابت، فهو يعمل على مدار الساعة، ويعالج الحالات من التزاحم البسيط حتى مشكلات العضّة المعقدة. يخطط للعلاج ويشرف عليه أخصائي التقويم لدينا د. نشاد ميثار، ويستغرق عادةً من ١٢ إلى ٢٤ شهراً.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "Usually 12 to 24 months", ar: "عادةً من ١٢ إلى ٢٤ شهراً" },
    },
    {
      label: { en: "Check-ups", ar: "المراجعات" },
      value: { en: "Every 6 to 10 weeks", ar: "كل ٦ إلى ١٠ أسابيع" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: { en: "All bite types, including complex cases", ar: "جميع أنواع العضّة، بما فيها الحالات المعقدة" },
    },
    {
      label: { en: "Led by", ar: "بإشراف" },
      value: { en: "Dr. Nishad Methar, Orthodontist", ar: "د. نشاد ميثار، أخصائي التقويم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What metal braces are",
        ar: "ما هو التقويم المعدني",
      },
      body: {
        en: `Metal braces are the classic fixed orthodontic appliance. A small stainless steel bracket is bonded to the front of each tooth, and a thin wire runs through all of them. The wire applies gentle, steady pressure, and over months the teeth move into their planned positions.

Today's metal braces are smaller and smoother than the ones many parents remember. The brackets are low-profile, and the wires are made from materials that stay active for longer, which means fewer adjustments and often more comfort.

Because braces are fixed, there's nothing to remember and nothing to lose. They work every hour of every day, which is why they're often the most reliable option for big tooth movements and bite correction.

At Zaytoon, every braces case is planned and overseen by Dr. Nishad Methar, our orthodontist. Metal braces are one of several options within [orthodontics](/services/orthodontics), alongside [ceramic braces](/services/ceramic-braces) and [clear aligners](/services/clear-aligners).`,
        ar: `التقويم المعدني هو جهاز التقويم الثابت التقليدي. تُثبّت حاصرة صغيرة من الفولاذ المقاوم للصدأ على واجهة كل سن، ويمر سلك رفيع عبرها جميعاً. يطبّق السلك ضغطاً لطيفاً وثابتاً، فتتحرك الأسنان على مدى أشهر إلى الأماكن المخطط لها.

التقويم المعدني اليوم أصغر وأنعم من الذي يتذكره كثير من الآباء. الحاصرات منخفضة الارتفاع، والأسلاك مصنوعة من مواد تبقى فعالة لفترة أطول، مما يعني جلسات ضبط أقل وراحة أكبر في كثير من الأحيان.

وبما أن التقويم ثابت، فلا شيء لتتذكره ولا شيء قد تفقده. فهو يعمل كل ساعة من كل يوم، ولهذا يكون غالباً الخيار الأكثر موثوقية للحركات الكبيرة وتصحيح العضّة.

في زيتون يخطط لكل حالة تقويم ويشرف عليها د. نشاد ميثار، أخصائي التقويم لدينا. والتقويم المعدني أحد الخيارات المتاحة ضمن [تقويم الأسنان](/services/orthodontics)، إلى جانب [التقويم الخزفي](/services/ceramic-braces) و[التقويم الشفاف](/services/clear-aligners).`,
      },
    },
    {
      heading: {
        en: "Problems braces can fix",
        ar: "المشكلات التي يعالجها التقويم",
      },
      body: {
        en: `Metal braces can treat almost every kind of orthodontic problem:

- **Crowding:** teeth that overlap or twist because there isn't enough room
- **Gaps:** spaces between teeth
- **Overbite and deep bite:** upper front teeth covering too much of the lower ones
- **Underbite:** lower teeth sitting in front of the upper teeth
- **Crossbite:** upper teeth biting inside the lower teeth
- **Open bite:** front teeth that don't meet when you close
- **Rotated or tilted teeth:** which can be hard to move with aligners
- **Impacted teeth:** such as a canine stuck in the gum, which can be guided into place

Signs it might be time for an assessment:

- Teeth that look crooked or crowded
- Biting your cheek or the roof of your mouth
- Difficulty biting into food with your front teeth
- Jaw discomfort or clicking linked to how your teeth meet
- An adult tooth that hasn't come through when it should

Braces are especially useful for complex cases. If your bite needs a lot of correction, or several teeth need significant rotation, Dr. Nishad Methar may recommend braces over aligners for a more predictable result.`,
        ar: `يمكن للتقويم المعدني علاج كل أنواع مشكلات التقويم تقريباً:

- **التزاحم:** أسنان متراكبة أو ملتفة لعدم وجود مساحة كافية
- **الفراغات:** مسافات بين الأسنان
- **العضّة العميقة:** تغطي الأسنان الأمامية العلوية جزءاً كبيراً من السفلية
- **العضّة العكسية:** الأسنان السفلية أمام العلوية
- **العضّة المتصالبة:** الأسنان العلوية تُطبق داخل السفلية
- **العضّة المفتوحة:** الأسنان الأمامية لا تتلامس عند الإطباق
- **الأسنان الملتفة أو المائلة:** التي قد يصعب تحريكها بالتقويم الشفاف
- **الأسنان المنطمرة:** مثل الناب المحصور في اللثة، الذي يمكن توجيهه إلى مكانه

علامات تدل على أن الوقت قد حان للتقييم:

- أسنان تبدو معوجة أو متزاحمة
- عض الخد أو سقف الفم
- صعوبة في قضم الطعام بالأسنان الأمامية
- انزعاج في الفك أو طقطقة مرتبطة بطريقة التقاء الأسنان
- سن دائمة لم تظهر في موعدها

التقويم مفيد بشكل خاص في الحالات المعقدة. فإذا كانت عضتك تحتاج إلى تصحيح كبير، أو كانت عدة أسنان تحتاج إلى دوران كبير، فقد يوصي د. نشاد ميثار بالتقويم الثابت بدلاً من الشفاف للحصول على نتيجة أكثر قابلية للتوقع.`,
      },
    },
    {
      heading: {
        en: "Who braces are for, and the right age",
        ar: "لمن يناسب التقويم، والعمر المناسب",
      },
      body: {
        en: `**Children around age 7:** this is a good age for a first orthodontic check. Most children won't need braces yet, but some benefit from [early orthodontic treatment](/services/early-orthodontic-treatment) to guide jaw growth or make space.

**Teens (about 11 to 16):** the most common time for braces. Most adult teeth are in, the jaws are still growing, and teeth tend to move well. Fixed braces are also a practical choice for teens, since there are no trays to forget or lose.

**Adults:** there's no upper age limit. As long as your teeth and gums are healthy, braces work at any age. Adult treatment can take a bit longer, and we keep a close eye on gum health throughout.

Metal braces are a good fit if you:

- Have a complex bite or significant crowding
- Want treatment that works without relying on daily wear
- Play sports and are happy to wear a mouthguard
- Prefer the most budget-friendly fixed option

We'll pause first if you have active gum disease, untreated decay or loose teeth. These are treated before braces go on, so your teeth move on a healthy foundation.`,
        ar: `**الأطفال في عمر ٧ سنوات تقريباً:** عمر مناسب لأول فحص تقويم. معظم الأطفال لن يحتاجوا إلى تقويم بعد، لكن بعضهم يستفيد من [علاج التقويم المبكر](/services/early-orthodontic-treatment) لتوجيه نمو الفك أو توفير المساحة.

**المراهقون (من ١١ إلى ١٦ سنة تقريباً):** الوقت الأكثر شيوعاً للتقويم. تكون معظم الأسنان الدائمة قد ظهرت، والفكان ما زالا ينموان، والأسنان تستجيب للحركة جيداً. والتقويم الثابت خيار عملي للمراهقين أيضاً، إذ لا توجد قوالب قد ينسونها أو يفقدونها.

**البالغون:** لا يوجد حد أعلى للعمر. ما دامت أسنانك ولثتك بصحة جيدة، فالتقويم ينجح في أي عمر. قد يستغرق علاج البالغين وقتاً أطول قليلاً، ونتابع صحة اللثة عن قرب طوال الفترة.

التقويم المعدني مناسب لك إذا كنت:

- لديك عضة معقدة أو تزاحم كبير
- تريد علاجاً يعمل دون الاعتماد على الارتداء اليومي
- تمارس الرياضة ولا تمانع ارتداء واقي الفم
- تفضّل الخيار الثابت الأقل تكلفة

نتوقف أولاً إذا كانت لديك أمراض لثة نشطة أو تسوس غير معالج أو أسنان متخلخلة. نعالج هذه المشكلات قبل تركيب التقويم، حتى تتحرك أسنانك على أساس سليم.`,
      },
    },
    {
      heading: {
        en: "Braces options and add-ons",
        ar: "خيارات التقويم وملحقاته",
      },
      body: {
        en: `Braces come in a few forms, and treatment sometimes needs extra parts to move teeth or the bite.

**Conventional metal braces:** brackets held to the wire with small elastic rings, which come in clear, silver or colours. Children and teens often enjoy picking a new colour at each visit.

**Ceramic braces:** they work the same way, but with tooth-coloured brackets that are less noticeable. See [ceramic braces](/services/ceramic-braces).

**Elastics (rubber bands):** small bands that connect upper and lower brackets to correct how the jaws meet. They only work if you wear them as instructed.

**Springs and power chains:** used to open or close spaces between teeth.

**Expanders and other appliances:** for some children and teens, a device to widen a narrow upper jaw is used before or alongside braces.

**Retainers:** everyone gets retainers at the end of treatment to stop the teeth drifting back. See [retainers](/services/retainers).

Dr. Nishad Methar will explain which parts your treatment needs and why, so there are no surprises along the way.`,
        ar: `يتوفر التقويم بعدة أشكال، وقد يحتاج العلاج أحياناً إلى أجزاء إضافية لتحريك الأسنان أو تعديل العضّة.

**التقويم المعدني التقليدي:** حاصرات تُثبّت على السلك بحلقات مطاطية صغيرة متوفرة بلون شفاف أو فضي أو ملون. ويستمتع الأطفال والمراهقون غالباً باختيار لون جديد في كل زيارة.

**التقويم الخزفي:** يعمل بالطريقة نفسها، لكن بحاصرات بلون الأسنان أقل ظهوراً. اطلع على [التقويم الخزفي](/services/ceramic-braces).

**الأربطة المطاطية:** أربطة صغيرة تصل بين الحاصرات العلوية والسفلية لتصحيح طريقة التقاء الفكين، ولا تنجح إلا إذا ارتديتها حسب التعليمات.

**النوابض والسلاسل المطاطية:** تُستخدم لفتح المسافات بين الأسنان أو إغلاقها.

**أجهزة التوسيع وغيرها:** لبعض الأطفال والمراهقين، يُستخدم جهاز لتوسيع الفك العلوي الضيق قبل التقويم أو معه.

**المثبتات:** يحصل الجميع على مثبتات في نهاية العلاج لمنع عودة الأسنان إلى وضعها السابق. اطلع على [المثبتات](/services/retainers).

سيشرح لك د. نشاد ميثار الأجزاء التي يحتاجها علاجك وسبب ذلك، حتى لا تكون هناك مفاجآت خلال الطريق.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's what to expect:

- **Consultation:** Dr. Nishad Methar examines your teeth, jaws and face, and we take a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), photos and X-rays.
- **Your plan:** we explain what needs correcting, the options, how long it should take and the cost. Nothing starts until you're happy.
- **Fitting day:** the teeth are cleaned, and brackets are bonded on one by one before the wire is placed. It takes about one to two hours and doesn't need an injection.
- **Getting used to them:** we show you how to clean around the braces and give you wax for any rubbing.
- **Adjustment visits:** every 6 to 10 weeks we check progress and change wires or elastics. These visits are usually short.
- **Removal:** once your teeth are in place, the brackets are gently removed and the teeth are polished.
- **Retainers:** we fit your retainers, often the same day, and keep checking your result.

Most metal braces treatments take 12 to 24 months. Simple cases can be quicker, while complex bites or jaw correction take longer. Wearing elastics as instructed and keeping appointments are the two biggest things that keep you on track.`,
        ar: `هذا ما يمكنك توقعه:

- **الاستشارة:** يفحص د. نشاد ميثار أسنانك وفكيك ووجهك، ونأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) وصوراً وأشعة.
- **خطتك:** نشرح ما يحتاج إلى تصحيح، والخيارات، والمدة المتوقعة، والتكلفة. ولا نبدأ شيئاً قبل أن تكون راضياً.
- **يوم التركيب:** تُنظّف الأسنان، ثم تُثبّت الحاصرات واحدة تلو الأخرى قبل وضع السلك. يستغرق ذلك نحو ساعة إلى ساعتين ولا يحتاج إلى حقن.
- **الاعتياد على التقويم:** نعلمك طريقة التنظيف حول التقويم، ونعطيك شمعاً لأي احتكاك.
- **زيارات الضبط:** كل ٦ إلى ١٠ أسابيع نتابع التقدم ونغير الأسلاك أو الأربطة المطاطية. وتكون هذه الزيارات قصيرة عادةً.
- **الإزالة:** عندما تستقر الأسنان في أماكنها، تُزال الحاصرات بلطف وتُلمّع الأسنان.
- **المثبتات:** نركّب المثبتات، غالباً في اليوم نفسه، ونستمر في متابعة النتيجة.

تستغرق معظم علاجات التقويم المعدني من ١٢ إلى ٢٤ شهراً. قد تكون الحالات البسيطة أسرع، بينما تستغرق العضّة المعقدة أو تصحيح الفك وقتاً أطول. وأهم ما يبقيك على المسار هو ارتداء الأربطة المطاطية حسب التعليمات والالتزام بالمواعيد.`,
      },
    },
    {
      heading: {
        en: "Living with braces, and why Zaytoon",
        ar: "الحياة مع التقويم، ولماذا زيتون",
      },
      body: {
        en: `For the first few days, your teeth will feel tender and the brackets may rub your cheeks. Soft food, regular pain relief and orthodontic wax help. Most people stop noticing their braces within a couple of weeks.

**Food:** avoid hard and sticky things like nuts, ice, popcorn, toffee and chewing gum. Cut crunchy food like apples and carrots into small pieces rather than biting into them.

**Cleaning:** brush after meals, angling the brush above and below the brackets. Use interdental brushes or floss threaders between the teeth. Plaque left around brackets can leave white marks on the teeth when the braces come off.

**Sport:** wear an orthodontic mouthguard for contact sports.

**If something breaks:** a loose bracket or poking wire isn't usually an emergency. Cover it with wax and call us to arrange a repair.

**After braces:** wear your retainers exactly as told. Teeth naturally try to drift back, especially in the first year.

Patients choose Zaytoon for braces because their treatment is planned and checked by an orthodontist, Dr. Nishad Methar, at every stage. You'll always know what's happening and why.

Ready to talk about straighter teeth? Book a consultation and we'll show you what's possible.`,
        ar: `في الأيام الأولى ستشعر بألم خفيف في أسنانك، وقد تحتك الحاصرات بخديك. الأطعمة الطرية والمسكنات العادية وشمع التقويم تساعد. ومعظم الناس لا يعودون يلاحظون التقويم خلال أسبوعين تقريباً.

**الطعام:** تجنب الأطعمة الصلبة واللزجة مثل المكسرات والثلج والفشار والحلوى اللزجة والعلكة. وقطّع الأطعمة المقرمشة مثل التفاح والجزر إلى قطع صغيرة بدلاً من قضمها.

**التنظيف:** نظّف أسنانك بعد الوجبات، مع توجيه الفرشاة فوق الحاصرات وتحتها. واستخدم فرشاة ما بين الأسنان أو خيط الأسنان المخصص. فالبلاك المتروك حول الحاصرات قد يترك بقعاً بيضاء على الأسنان بعد إزالة التقويم.

**الرياضة:** ارتدِ واقي فم مخصصاً للتقويم في الرياضات التي فيها احتكاك.

**إذا انكسر شيء:** الحاصرة المتخلخلة أو السلك الذي ينغز ليس حالة طارئة عادةً. غطّه بالشمع واتصل بنا لترتيب الإصلاح.

**بعد التقويم:** ارتدِ المثبتات تماماً كما نخبرك. فالأسنان تميل بطبيعتها إلى العودة، خاصة في السنة الأولى.

يختار المرضى زيتون للتقويم لأن علاجهم يخطط له ويتابعه أخصائي تقويم، د. نشاد ميثار، في كل مرحلة. وستعرف دائماً ما يحدث وسببه.

مستعد للحديث عن أسنان أكثر انتظاماً؟ احجز استشارتك وسنعرض لك ما يمكن تحقيقه.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do braces hurt?", ar: "هل التقويم مؤلم؟" },
      answer: {
        en: "Fitting doesn't hurt. Your teeth will feel sore for a few days afterwards and after some adjustments. It's usually mild and settles with soft food and regular pain relief.",
        ar: "التركيب نفسه لا يؤلم. ستشعر بألم في أسنانك لبضعة أيام بعده وبعد بعض جلسات الضبط، ويكون عادةً خفيفاً ويهدأ مع الأطعمة الطرية والمسكنات العادية.",
      },
    },
    {
      question: { en: "How long will I wear braces?", ar: "كم سأرتدي التقويم؟" },
      answer: {
        en: "Most people wear them for 12 to 24 months. Your plan will give you a realistic estimate based on your teeth and bite.",
        ar: "يرتديه معظم الناس من ١٢ إلى ٢٤ شهراً. وستعطيك خطتك تقديراً واقعياً بناءً على أسنانك وعضتك.",
      },
    },
    {
      question: { en: "Can I still play sport with braces?", ar: "هل يمكنني ممارسة الرياضة مع التقويم؟" },
      answer: {
        en: "Yes. Wear an orthodontic mouthguard for contact sports to protect your teeth, lips and braces.",
        ar: "نعم. ارتدِ واقي فم مخصصاً للتقويم في الرياضات التي فيها احتكاك لحماية أسنانك وشفتيك والتقويم.",
      },
    },
    {
      question: { en: "What if a bracket comes loose?", ar: "ماذا لو انفكت حاصرة؟" },
      answer: {
        en: "It's not usually urgent. Cover any sharp part with wax and call us. We'll arrange a time to fix it.",
        ar: "ليس أمراً عاجلاً عادةً. غطِّ أي جزء حاد بالشمع واتصل بنا، وسنرتب موعداً لإصلاحه.",
      },
    },
    {
      question: { en: "How much do metal braces cost?", ar: "كم تكلفة التقويم المعدني؟" },
      answer: {
        en: "It depends on how complex your case is and how long treatment takes. You'll get a clear price in your treatment plan before you commit.",
        ar: "تعتمد التكلفة على مدى تعقيد حالتك ومدة العلاج. ستحصل على سعر واضح ضمن خطة العلاج قبل أن تلتزم.",
      },
    },
  ],
};
