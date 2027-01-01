import type { Service } from "@/types";

/**
 * Long-form content for the Orthodontics service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold.
 */
export const orthodonticsContent: Pick<Service, "summary" | "facts" | "sections" | "faqs"> = {
  summary: {
    en: "Orthodontics straightens teeth and corrects how your upper and lower jaws meet. At Zaytoon we treat children, teens and adults with clear aligners or braces, planned from a 3D scan of your teeth. Most treatments take between 6 and 24 months, and you'll know your plan, timeline and cost before anything starts.",
    ar: "يعمل تقويم الأسنان على ترتيب الأسنان وتصحيح طريقة التقاء الفكين العلوي والسفلي. في زيتون نعالج الأطفال والمراهقين والبالغين بالتقويم الشفاف أو التقويم الثابت، وفق خطة مبنية على مسح ثلاثي الأبعاد لأسنانك. تستغرق معظم الحالات ما بين ٦ و٢٤ شهراً، وستعرف خطتك ومدتها وتكلفتها قبل أن نبدأ أي شيء.",
  },
  facts: [
    {
      label: {
        en: "Treatment time",
        ar: "مدة العلاج",
      },
      value: {
        en: "6 to 24 months",
        ar: "من ٦ إلى ٢٤ شهراً",
      },
    },
    {
      label: {
        en: "First check-up",
        ar: "أول فحص",
      },
      value: {
        en: "Around age 7",
        ar: "في عمر ٧ سنوات تقريباً",
      },
    },
    {
      label: {
        en: "Options",
        ar: "الخيارات",
      },
      value: {
        en: "Clear aligners, metal and ceramic braces",
        ar: "تقويم شفاف، تقويم معدني وخزفي",
      },
    },
    {
      label: {
        en: "Check-ups",
        ar: "المراجعات",
      },
      value: {
        en: "Every 6 to 10 weeks",
        ar: "كل ٦ إلى ١٠ أسابيع",
      },
    },
  ],
  sections: [
    {
      heading: {
        en: "Introduction to orthodontics",
        ar: "مقدمة عن تقويم الأسنان",
      },
      body: {
        en: `Orthodontics is the part of dentistry that moves teeth into better positions and guides how the jaws line up. Most people think of it as a way to get straighter teeth, and that's a big part of it. The bigger goal is a bite that works properly: teeth that meet evenly, a jaw that moves comfortably, and a smile that's easier to keep clean for the rest of your life.

Teeth move when gentle, steady pressure is applied over time. The bone around each tooth slowly reshapes as the tooth shifts, which is why treatment takes months. Rushing it isn't safe for the roots or gums, so a good plan moves teeth at a pace your body can handle.

At Zaytoon, every orthodontic case starts with a digital scan and a proper assessment of your teeth, jaws and face. From there we plan the movement tooth by tooth, show you what to expect, and only then start treatment.

Our orthodontic care is led by Dr. Nishad Methar, our orthodontist, who plans and oversees every case from the first scan to the final retainer.`,
        ar: `تقويم الأسنان هو فرع طب الأسنان الذي يحرّك الأسنان إلى أماكن أفضل ويوجّه طريقة اصطفاف الفكين. يراه كثيرون وسيلة للحصول على أسنان مستقيمة، وهذا جزء كبير منه. أما الهدف الأكبر فهو عضّة تعمل بشكل صحيح: أسنان تلتقي بتوازن، وفك يتحرك براحة، وابتسامة يسهل الحفاظ على نظافتها مدى الحياة.

تتحرك الأسنان عند تطبيق ضغط لطيف وثابت على مدى فترة من الزمن. يعيد العظم المحيط بكل سن تشكيل نفسه ببطء مع تحرّكها، ولهذا يستغرق العلاج أشهراً. التسرّع ليس آمناً للجذور أو اللثة، لذلك تحرّك الخطة الجيدة الأسنان بالوتيرة التي يتحملها جسمك.

في زيتون، تبدأ كل حالة تقويم بمسح رقمي وتقييم دقيق للأسنان والفكين والوجه. بعدها نخطط لحركة كل سن على حدة، ونوضح لك ما يمكن توقعه، ثم نبدأ العلاج.

يشرف على رعاية التقويم لدينا د. نشاد ميثار، أخصائي التقويم في المركز، الذي يخطط لكل حالة ويتابعها من أول مسح حتى المثبّت النهائي.`,
      },
    },
    {
      heading: {
        en: "Common problems and signs to look for",
        ar: "المشكلات الشائعة وعلامات تستدعي الفحص",
      },
      body: {
        en: `Some bite problems are easy to spot in the mirror. Others only show up on a scan. These are the ones we see most often:

- **Crowding:** not enough space for all your teeth, so they overlap or twist. Crowded teeth are harder to clean and collect plaque more easily.
- **Gaps and spacing:** spaces between teeth, often from small teeth, missing teeth or a habit like tongue thrusting.
- **Overbite:** the upper front teeth cover too much of the lower ones when you bite down. A deep overbite can wear the lower teeth or hurt the gums behind the upper teeth.
- **Underbite:** the lower teeth sit in front of the upper teeth. This often involves jaw growth, so an early check helps.
- **Crossbite:** some upper teeth bite inside the lower teeth. Left alone, it can cause uneven wear and push the jaw to one side.
- **Open bite:** the front teeth don't touch when the back teeth are closed, which makes biting into a sandwich awkward.
- **Protruding front teeth:** upper teeth that stick out are more likely to get chipped in a fall or during sport.

Many people have more than one of these at the same time. That's normal, and it's why we plan from a full assessment rather than fixing one tooth at a time.

You don't need a dentist to tell you something feels off. Book an assessment if you notice any of these in yourself or your child:

- Teeth that overlap, twist or have obvious gaps
- Often biting your cheek or the roof of your mouth
- Jaw clicking, soreness or tiredness after chewing
- Trouble biting or chewing certain foods
- Breathing through the mouth most of the time
- Baby teeth falling out very early or very late
- Thumb or finger sucking past the toddler years
- Feeling self-conscious about smiling in photos

None of these means you definitely need braces. They're simply good reasons to get checked.`,
        ar: `بعض مشكلات العضّة يسهل ملاحظتها في المرآة، وبعضها لا يظهر إلا في المسح. هذه أكثر المشكلات التي نراها:

- **تزاحم الأسنان:** لا توجد مساحة كافية لكل الأسنان، فتتراكب أو تلتف. تنظيف الأسنان المتزاحمة أصعب وتتراكم عليها البلاك بسهولة أكبر.
- **الفراغات بين الأسنان:** مسافات بين الأسنان، غالباً بسبب صغر حجم الأسنان أو فقدان بعضها أو عادة مثل دفع اللسان.
- **العضّة العميقة:** تغطي الأسنان الأمامية العلوية جزءاً كبيراً من السفلية عند الإطباق. قد تسبب تآكل الأسنان السفلية أو إيذاء اللثة خلف الأسنان العلوية.
- **العضّة العكسية:** تقع الأسنان السفلية أمام العلوية. غالباً ما يرتبط ذلك بنمو الفك، لذا يفيد الفحص المبكر.
- **العضّة المتصالبة:** تُطبق بعض الأسنان العلوية داخل السفلية. إذا تُركت دون علاج قد تسبب تآكلاً غير متساوٍ وتدفع الفك إلى جهة واحدة.
- **العضّة المفتوحة:** لا تتلامس الأسنان الأمامية عند إغلاق الخلفية، مما يجعل قضم الطعام صعباً.
- **بروز الأسنان الأمامية:** الأسنان العلوية البارزة أكثر عرضة للكسر عند السقوط أو أثناء الرياضة.

كثيرون لديهم أكثر من مشكلة في الوقت نفسه. هذا أمر طبيعي، ولهذا نخطط بناءً على تقييم شامل بدلاً من إصلاح سن واحدة في كل مرة.

لا تحتاج إلى طبيب ليخبرك أن هناك شيئاً غير طبيعي. احجز تقييماً إذا لاحظت أياً من هذه العلامات لديك أو لدى طفلك:

- أسنان متراكبة أو ملتفة أو بينها فراغات واضحة
- عضّ الخد أو سقف الفم بشكل متكرر
- طقطقة الفك أو ألمه أو تعبه بعد المضغ
- صعوبة في قضم أو مضغ بعض الأطعمة
- التنفس من الفم معظم الوقت
- سقوط الأسنان اللبنية مبكراً جداً أو متأخراً جداً
- مص الإبهام أو الأصابع بعد سنوات الطفولة الأولى
- الشعور بالحرج من الابتسام في الصور

وجود أي منها لا يعني بالضرورة أنك تحتاج إلى تقويم، لكنها أسباب جيدة لإجراء فحص.`,
      },
    },
    {
      heading: {
        en: "The right age, and who it's for",
        ar: "العمر المناسب ولمن يناسب التقويم",
      },
      body: {
        en: `There's no single right age, but there is a right time to get checked, and for children that's earlier than most parents expect.

**Children (around age 7):** by this age the first adult molars and front teeth have usually come through, so we can see how the bite is developing. Most children don't need treatment yet. A check now lets us spot problems like crossbites or jaw growth issues early, when they're easier to guide.

**Early treatment (ages 7 to 10):** a small number of children benefit from a short first phase, for example to widen a narrow upper jaw or make room for adult teeth. This can make later treatment shorter or simpler. We'll only suggest it if it really helps.

**Teens (ages 11 to 16):** the most common time for [braces](/services/metal-braces) or [aligners](/services/clear-aligners). Most adult teeth are in, the jaws are still growing, and teeth tend to move well.

**Adults:** there's no upper age limit. As long as your teeth and gums are healthy, teeth can be moved at any age. Plenty of adults start treatment in their 30s, 40s and beyond, either because they never had the chance as teenagers or because their teeth shifted after earlier braces. Adult treatment can take a little longer, and we keep a closer eye on gum health along the way.

Orthodontics suits anyone who wants straighter teeth or a more comfortable bite and has a healthy mouth to start from. It's a good fit if you:

- Want to fix crowding, gaps or a bite problem
- Had braces before and your teeth have moved back
- Need teeth lined up before other work, like [implants](/services/dental-implants), crowns or [veneers](/services/porcelain-veneers)
- Have jaw discomfort linked to the way your teeth meet

There are a few cases where we'll pause first. Active gum disease, untreated decay or loose teeth need to be sorted before teeth are moved. If that's you, we'll treat those first and start orthodontics once your mouth is ready. Some severe jaw problems in adults also need a combined plan with an oral surgeon, and we'll explain that clearly if it applies to you.`,
        ar: `لا يوجد عمر واحد مناسب للجميع، لكن هناك وقت مناسب للفحص، وهو لدى الأطفال أبكر مما يتوقعه معظم الآباء.

**الأطفال (في عمر ٧ سنوات تقريباً):** في هذا العمر تكون الأضراس الدائمة الأولى والأسنان الأمامية قد ظهرت عادةً، فنستطيع رؤية كيف تتطور العضّة. معظم الأطفال لا يحتاجون إلى علاج بعد، لكن الفحص الآن يساعدنا على اكتشاف مشكلات مثل العضّة المتصالبة أو مشكلات نمو الفك مبكراً، حين يكون توجيهها أسهل.

**العلاج المبكر (من ٧ إلى ١٠ سنوات):** يستفيد عدد قليل من الأطفال من مرحلة أولى قصيرة، مثل توسيع فك علوي ضيق أو توفير مساحة للأسنان الدائمة. قد يجعل ذلك العلاج اللاحق أقصر أو أبسط، ولن نقترحه إلا إذا كان مفيداً فعلاً.

**المراهقون (من ١١ إلى ١٦ سنة):** الوقت الأكثر شيوعاً لارتداء [التقويم الثابت](/services/metal-braces) أو [التقويم الشفاف](/services/clear-aligners). تكون معظم الأسنان الدائمة قد ظهرت، والفكان ما زالا ينموان، والأسنان تستجيب للحركة بشكل جيد.

**البالغون:** لا يوجد حد أعلى للعمر. ما دامت أسنانك ولثتك بصحة جيدة يمكن تحريك الأسنان في أي عمر. كثير من البالغين يبدؤون العلاج في الثلاثينيات والأربعينيات وما بعدها، إما لأنهم لم تتح لهم الفرصة في المراهقة أو لأن أسنانهم تحركت بعد تقويم سابق. قد يستغرق علاج البالغين وقتاً أطول قليلاً، ونتابع صحة اللثة عن قرب طوال الفترة.

يناسب التقويم كل من يريد أسناناً أكثر انتظاماً أو عضّة أكثر راحة، بشرط أن يكون الفم بصحة جيدة. هو خيار مناسب لك إذا كنت:

- تريد علاج التزاحم أو الفراغات أو مشكلة في العضّة
- خضعت لتقويم سابقاً وعادت أسنانك إلى وضعها القديم
- تحتاج إلى ترتيب الأسنان قبل علاج آخر مثل [الزراعة](/services/dental-implants) أو التيجان أو [القشور](/services/smile-designing)
- تعاني من انزعاج في الفك مرتبط بطريقة التقاء الأسنان

في بعض الحالات نتوقف أولاً. أمراض اللثة النشطة أو التسوس غير المعالج أو الأسنان المتخلخلة يجب علاجها قبل تحريك الأسنان. إذا كانت هذه حالتك فسنعالجها أولاً ثم نبدأ التقويم عندما يكون فمك جاهزاً. كما تحتاج بعض مشكلات الفك الشديدة لدى البالغين إلى خطة مشتركة مع جراح الفم، وسنشرح لك ذلك بوضوح إن كان ينطبق عليك.`,
      },
    },
    {
      heading: {
        en: "Your treatment options",
        ar: "خيارات العلاج المتاحة",
      },
      body: {
        en: `There isn't one best appliance. The right choice depends on your bite, your lifestyle and how much you mind treatment showing. These are the options we offer:

**Clear aligners:** a series of thin, removable trays made from a 3D scan of your teeth. You switch to a new set every week or two, and each one moves your teeth a little. They're almost invisible and you take them out to eat and brush. The catch is that they only work if you wear them 20 to 22 hours a day.

**Metal braces:** small brackets bonded to each tooth and connected by a wire. Modern metal braces are much smaller than they used to be. They're fixed in place, so there's nothing to remember, and they handle complex tooth movements very well.

**Ceramic braces:** they work like metal braces, but the brackets are tooth-coloured so they blend in. A good middle ground if you want fixed braces that are less noticeable.

**Retainers and early appliances:** for children we sometimes use simple appliances to guide jaw growth or hold space for adult teeth. Everyone who finishes treatment gets a [retainer](/services/retainers) to keep their teeth in the new position.

At your consultation we'll tell you which options suit your case and why. If more than one works, the choice is yours.`,
        ar: `لا يوجد جهاز واحد هو الأفضل للجميع. يعتمد الاختيار المناسب على عضّتك ونمط حياتك ومدى اهتمامك بظهور التقويم. هذه الخيارات التي نقدمها:

**التقويم الشفاف:** سلسلة من القوالب الرقيقة القابلة للإزالة، تُصنع من مسح ثلاثي الأبعاد لأسنانك. تنتقل إلى مجموعة جديدة كل أسبوع أو أسبوعين، وكل مجموعة تحرّك أسنانك قليلاً. تكاد تكون غير مرئية، وتخلعها عند الأكل وتنظيف الأسنان. لكنها لا تنجح إلا إذا ارتديتها من ٢٠ إلى ٢٢ ساعة يومياً.

**التقويم المعدني:** حاصرات صغيرة تُثبّت على كل سن وتتصل بسلك. أصبح التقويم المعدني الحديث أصغر بكثير مما كان عليه. بما أنه ثابت فلا داعي لتذكر ارتدائه، وهو فعّال جداً في حركات الأسنان المعقدة.

**التقويم الخزفي:** يعمل مثل التقويم المعدني، لكن حاصراته بلون الأسنان فلا تكاد تُلاحظ. خيار وسط مناسب إذا أردت تقويماً ثابتاً أقل ظهوراً.

**المثبتات والأجهزة المبكرة:** نستخدم أحياناً للأطفال أجهزة بسيطة لتوجيه نمو الفك أو حفظ المساحة للأسنان الدائمة. وكل من ينهي العلاج يحصل على [مثبّت](/services/retainers) يحافظ على الأسنان في وضعها الجديد.

في الاستشارة سنخبرك بالخيارات المناسبة لحالتك وسبب ذلك. وإذا كان أكثر من خيار مناسباً فالقرار لك.`,
      },
    },
    {
      heading: {
        en: "How treatment works and how long it takes",
        ar: "خطوات العلاج ومدته",
      },
      body: {
        en: `Here's what to expect, from your first visit to your final retainer.

- **Consultation and 3D scan:** we talk about what bothers you, examine your teeth, gums and jaws, and take a digital scan in place of messy impressions. X-rays are taken if needed.
- **Your treatment plan:** we show you how your teeth will move, which options suit you, how long it should take and what it costs. Nothing starts until you're happy with the plan.
- **Fitting:** braces are fitted in one appointment. With aligners, you get your first trays and learn how to wear and clean them.
- **Regular check-ups:** we see you every 6 to 10 weeks to adjust braces or check your aligner progress. These visits are usually short.
- **Finishing and retention:** once your teeth are in place, braces come off or aligners finish, and we fit your retainers. We keep checking your result for a while after treatment.

Most orthodontic treatment takes between 6 and 24 months. Minor crowding or a small gap might be done in under a year. Bite correction, severe crowding or guiding jaw growth takes longer.

A few things affect your timeline:

- How far your teeth need to move
- Your age and how your bone responds
- The type of appliance you choose
- How closely you follow instructions, especially aligner wear time and elastics
- Keeping your check-up appointments

We'll give you a realistic estimate at the start and keep you updated as you go.`,
        ar: `هذا ما يمكنك توقعه، من زيارتك الأولى حتى المثبّت النهائي.

- **الاستشارة والمسح ثلاثي الأبعاد:** نتحدث عما يزعجك، ونفحص أسنانك ولثتك وفكيك، ونأخذ مسحاً رقمياً بدلاً من الطبعات التقليدية المزعجة، مع صور الأشعة عند الحاجة.
- **خطة العلاج:** نعرض عليك كيف ستتحرك أسنانك، والخيارات المناسبة لك، والمدة المتوقعة، والتكلفة. لا نبدأ شيئاً قبل أن تكون راضياً عن الخطة.
- **التركيب:** يُركّب التقويم الثابت في موعد واحد. أما مع التقويم الشفاف فتحصل على أول مجموعة وتتعلم طريقة ارتدائها وتنظيفها.
- **المراجعات الدورية:** نراك كل ٦ إلى ١٠ أسابيع لضبط التقويم أو متابعة تقدم التقويم الشفاف. هذه الزيارات قصيرة عادةً.
- **الإنهاء والتثبيت:** عندما تستقر الأسنان في مكانها نزيل التقويم أو تنتهي مجموعات التقويم الشفاف، ثم نركّب المثبتات. ونستمر في متابعة النتيجة لفترة بعد انتهاء العلاج.

تستغرق معظم علاجات التقويم ما بين ٦ و٢٤ شهراً. قد ينتهي علاج التزاحم البسيط أو الفراغ الصغير في أقل من سنة، بينما يحتاج تصحيح العضّة أو التزاحم الشديد أو توجيه نمو الفك وقتاً أطول.

تؤثر عدة عوامل على المدة:

- المسافة التي تحتاج الأسنان إلى قطعها
- عمرك وطريقة استجابة العظم
- نوع الجهاز الذي تختاره
- مدى التزامك بالتعليمات، خاصة ساعات ارتداء التقويم الشفاف والأربطة المطاطية
- الالتزام بمواعيد المراجعة

سنعطيك تقديراً واقعياً في البداية ونطلعك على التقدم طوال الطريق.`,
      },
    },
    {
      heading: {
        en: "Life with braces, and keeping your result",
        ar: "الحياة مع التقويم والحفاظ على النتيجة",
      },
      body: {
        en: `The first few days with new braces or a new set of aligners usually feel tight or a little sore. That's your teeth starting to move, and it settles quickly. Soft food and regular pain relief help in the meantime.

**Eating:** with braces, avoid very hard or sticky foods like nuts, ice, toffee and chewing gum, and cut crunchy food into small pieces. With aligners you can eat anything, but take the trays out first and brush before putting them back in.

**Cleaning:** brush after meals and use interdental brushes or floss threaders around the brackets. Good cleaning during treatment prevents white marks on your teeth once the braces come off.

**Sport and daily life:** wear a mouthguard for contact sports. Most people stop noticing their braces or aligners within a couple of weeks.

**Keeping your result:** Teeth naturally try to drift back toward where they started, especially in the first year after treatment. That's why the retainer matters as much as the treatment itself.

You might get a fixed retainer (a thin wire bonded behind your front teeth), a removable clear retainer that you wear at night, or both. We'll explain how long to wear yours and check it at your regular dental visits. Skip the retainer and you risk losing the result you worked for.

Want to see what's possible for your smile? Book a consultation and we'll take it from there.`,
        ar: `في الأيام الأولى بعد تركيب التقويم أو بدء مجموعة جديدة من التقويم الشفاف تشعر عادةً بضغط أو ألم خفيف. هذا يعني أن أسنانك بدأت تتحرك، ويزول سريعاً. الأطعمة الطرية والمسكنات العادية تساعد في هذه الفترة.

**الأكل:** مع التقويم الثابت تجنّب الأطعمة الصلبة جداً أو اللزجة مثل المكسرات والثلج والحلوى اللزجة والعلكة، وقطّع الأطعمة المقرمشة إلى قطع صغيرة. أما مع التقويم الشفاف فيمكنك أكل أي شيء، لكن اخلع القوالب أولاً ونظّف أسنانك قبل إعادتها.

**التنظيف:** نظّف أسنانك بعد الوجبات واستخدم فرشاة ما بين الأسنان أو خيط الأسنان المخصص حول الحاصرات. التنظيف الجيد أثناء العلاج يمنع ظهور بقع بيضاء على الأسنان بعد إزالة التقويم.

**الرياضة والحياة اليومية:** استخدم واقي الفم في الرياضات التي فيها احتكاك. معظم الناس يعتادون على التقويم خلال أسبوعين تقريباً.

**الحفاظ على النتيجة:** تميل الأسنان بطبيعتها إلى العودة نحو وضعها الأصلي، خاصة في السنة الأولى بعد العلاج. لهذا يكون المثبّت بنفس أهمية العلاج نفسه.

قد تحصل على مثبّت ثابت (سلك رفيع يُثبّت خلف الأسنان الأمامية)، أو مثبّت شفاف متحرك ترتديه ليلاً، أو كليهما. سنشرح لك مدة ارتدائه ونتحقق منه في زياراتك الدورية. وإذا أهملت المثبّت فقد تخسر النتيجة التي تعبت من أجلها.

هل تريد أن تعرف ما يمكن تحقيقه لابتسامتك؟ احجز استشارتك وسنتولى الباقي.`,
      },
    },
  ],
  faqs: [
    {
      question: {
        en: "Do braces hurt?",
        ar: "هل التقويم مؤلم؟",
      },
      answer: {
        en: "You'll feel pressure and some soreness for a few days after fitting and after each adjustment. It's usually mild and fades quickly. Most people manage fine with soft food and regular pain relief.",
        ar: "ستشعر بضغط وألم خفيف لبضعة أيام بعد التركيب وبعد كل ضبط. يكون عادةً خفيفاً ويزول سريعاً، ويكفي معظم الناس تناول أطعمة طرية ومسكن عادي.",
      },
    },
    {
      question: {
        en: "Are clear aligners as good as braces?",
        ar: "هل التقويم الشفاف بنفس فعالية التقويم الثابت؟",
      },
      answer: {
        en: "For many mild to moderate cases, yes. Some complex movements are still easier with fixed braces. We'll tell you honestly which works better for your bite.",
        ar: "في كثير من الحالات البسيطة والمتوسطة نعم. بعض الحركات المعقدة ما زالت أسهل بالتقويم الثابت، وسنخبرك بصراحة أيهما أنسب لعضّتك.",
      },
    },
    {
      question: {
        en: "How much does orthodontic treatment cost?",
        ar: "كم تبلغ تكلفة تقويم الأسنان؟",
      },
      answer: {
        en: "It depends on your case, the type of appliance and how long treatment takes. You'll get a clear price in your treatment plan before you commit to anything.",
        ar: "تعتمد التكلفة على حالتك ونوع الجهاز ومدة العلاج. ستحصل على سعر واضح ضمن خطة العلاج قبل أن تلتزم بأي شيء.",
      },
    },
    {
      question: {
        en: "Will I need to wear a retainer forever?",
        ar: "هل سأحتاج إلى ارتداء المثبّت للأبد؟",
      },
      answer: {
        en: "Teeth can move throughout life, so we recommend wearing a retainer long term, usually only at night. We'll guide you on how often once treatment ends.",
        ar: "يمكن أن تتحرك الأسنان طوال الحياة، لذا ننصح بارتداء المثبّت على المدى الطويل، وغالباً ليلاً فقط. سنرشدك إلى عدد مرات ارتدائه بعد انتهاء العلاج.",
      },
    },
    {
      question: {
        en: "What happens at the first consultation?",
        ar: "ماذا يحدث في الاستشارة الأولى؟",
      },
      answer: {
        en: "We talk about your goals, examine your teeth and jaws, take a 3D scan and any X-rays needed, then walk you through your options. You'll leave knowing whether you need treatment and what it would involve.",
        ar: "نتحدث عن أهدافك، ونفحص أسنانك وفكيك، ونأخذ مسحاً ثلاثي الأبعاد وأي أشعة لازمة، ثم نشرح لك الخيارات. ستغادر وأنت تعرف إن كنت تحتاج إلى علاج وما الذي يتضمنه.",
      },
    },
  ],
};
