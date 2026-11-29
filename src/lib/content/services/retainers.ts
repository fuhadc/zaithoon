import type { LongFormContent } from "./types";

/**
 * Long-form content for the Retainers service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const retainersContent: LongFormContent = {
  summary: {
    en: "A retainer keeps your teeth in their new position after braces or aligners. Teeth naturally try to drift back, especially in the first year, so wearing a retainer is what protects your result. We offer fixed and removable retainers, made from a digital scan, with care overseen by our orthodontist, Dr. Nishad Methar.",
    ar: "يحافظ المثبّت على أسنانك في وضعها الجديد بعد التقويم الثابت أو الشفاف. تميل الأسنان بطبيعتها إلى العودة، خاصة في السنة الأولى، وارتداء المثبّت هو ما يحمي نتيجتك. نقدم مثبتات ثابتة ومتحركة تُصنع من مسح رقمي، بإشراف أخصائي التقويم لدينا د. نشاد ميثار.",
  },
  facts: [
    {
      label: { en: "Types", ar: "الأنواع" },
      value: { en: "Fixed wire, clear removable", ar: "سلك ثابت، شفاف متحرك" },
    },
    {
      label: { en: "Wear", ar: "الارتداء" },
      value: { en: "Usually nightly, long term", ar: "عادةً ليلاً، على المدى الطويل" },
    },
    {
      label: { en: "Made from", ar: "تُصنع من" },
      value: { en: "Digital 3D scan", ar: "مسح رقمي ثلاثي الأبعاد" },
    },
    {
      label: { en: "Led by", ar: "بإشراف" },
      value: { en: "Dr. Nishad Methar, Orthodontist", ar: "د. نشاد ميثار، أخصائي التقويم" },
    },
  ],
  sections: [
    {
      heading: {
        en: "Why retainers matter",
        ar: "لماذا المثبتات مهمة",
      },
      body: {
        en: `When braces come off or you finish your last aligner, your teeth are in their new position, but they're not settled yet. The bone and gum fibres around each tooth take time to adapt, and in the meantime the teeth are pulled gently back toward where they started.

On top of that, teeth keep moving slightly throughout life. Even people who never had braces often notice their lower front teeth getting more crowded with age.

A retainer holds your teeth in place while they settle, and then protects them from that natural drift. Without one, teeth can shift back in weeks or months, and the result you spent time and money on can be partly lost.

At Zaytoon, retainers are part of every [orthodontics](/services/orthodontics) plan. Dr. Nishad Methar, our orthodontist, will recommend the right type for your teeth and explain exactly how to wear it.

We also make replacement retainers for people who had treatment elsewhere, and can help if your teeth have shifted since.`,
        ar: `عندما يُزال التقويم أو تنتهي من آخر قالب في التقويم الشفاف، تكون أسنانك في وضعها الجديد، لكنها لم تستقر بعد. يحتاج العظم وألياف اللثة حول كل سن إلى وقت للتكيف، وفي الأثناء تُسحب الأسنان بلطف نحو وضعها الأصلي.

إضافة إلى ذلك، تستمر الأسنان في التحرك قليلاً طوال الحياة. وحتى من لم يرتدوا تقويماً قط يلاحظون غالباً ازدياد تزاحم أسنانهم الأمامية السفلية مع التقدم في العمر.

يحافظ المثبّت على أسنانك في مكانها حتى تستقر، ثم يحميها من هذا التحرك الطبيعي. ودونه قد تعود الأسنان إلى الخلف خلال أسابيع أو أشهر، وقد تخسر جزءاً من النتيجة التي بذلت فيها الوقت والمال.

في زيتون المثبتات جزء من كل خطة [تقويم](/services/orthodontics). وسيوصي أخصائي التقويم لدينا د. نشاد ميثار بالنوع المناسب لأسنانك، ويشرح لك بالضبط طريقة ارتدائه.

كما نصنع مثبتات بديلة لمن خضعوا للعلاج في مكان آخر، ويمكننا المساعدة إذا تحركت أسنانك منذ ذلك الحين.`,
      },
    },
    {
      heading: {
        en: "Signs you need a new or replacement retainer",
        ar: "علامات تدل على حاجتك إلى مثبّت جديد أو بديل",
      },
      body: {
        en: `Retainers don't last forever, and life gets in the way. Book a check if you notice:

- **Your retainer feels tight:** when you put it in after a few nights off, which means your teeth have started to move
- **It no longer fits:** it won't sit down fully or rocks on your teeth
- **It's cracked, warped or lost:** removable retainers can split with time or be bent by heat
- **A fixed wire has come loose:** or you can feel a rough patch where it's come away from a tooth
- **Your teeth have shifted:** a gap has reopened or a tooth has turned
- **It's become cloudy or smelly:** even with cleaning, older clear retainers can build up deposits

If a fixed retainer comes loose, try not to leave it. A wire attached to only some teeth can still move them, but in the wrong direction. Call us and we'll rebond or replace it.

If your teeth have moved a little, a new retainer can sometimes gently bring them back. If they've moved more, a short course of [clear aligners](/services/clear-aligners) may be needed first.`,
        ar: `المثبتات لا تدوم إلى الأبد، والحياة اليومية قد تشغلك عنها. احجز فحصاً إذا لاحظت:

- **أن المثبّت أصبح مشدوداً:** عند ارتدائه بعد بضع ليالٍ من الانقطاع، وهذا يعني أن أسنانك بدأت تتحرك
- **أنه لم يعد يناسب أسنانك:** لا يستقر بالكامل أو يتأرجح عليها
- **أنه تشقق أو تشوه أو ضاع:** قد تتشقق المثبتات المتحركة مع الوقت أو تنثني بسبب الحرارة
- **أن السلك الثابت تخلخل:** أو تشعر بجزء خشن حيث انفصل عن إحدى الأسنان
- **أن أسنانك تحركت:** عاد فراغ للظهور أو التفت إحدى الأسنان
- **أنه أصبح معتماً أو ذا رائحة:** حتى مع التنظيف، قد تتراكم الترسبات على المثبتات الشفافة القديمة

إذا تخلخل المثبّت الثابت فلا تتركه. فالسلك المثبت على بعض الأسنان فقط قد يحركها، لكن في الاتجاه الخاطئ. اتصل بنا وسنعيد تثبيته أو نستبدله.

إذا تحركت أسنانك قليلاً، فقد يعيدها مثبّت جديد بلطف أحياناً. أما إذا تحركت أكثر، فقد تحتاج أولاً إلى دورة قصيرة من [التقويم الشفاف](/services/clear-aligners).`,
      },
    },
    {
      heading: {
        en: "Who needs a retainer",
        ar: "من يحتاج إلى مثبّت",
      },
      body: {
        en: `**Everyone who finishes orthodontic treatment:** whether you had [metal braces](/services/metal-braces), [ceramic braces](/services/ceramic-braces) or clear aligners, you'll need a retainer afterwards.

**Children after early treatment:** a retainer or holding appliance often keeps the result of [early orthodontic treatment](/services/early-orthodontic-treatment) in place until the rest of the adult teeth come in.

**Adults who had braces years ago:** if you've lost or stopped wearing your retainer and your teeth are still in a good position, a new one can help keep them there.

**People with gum disease:** when gum and bone support has been lost, teeth can drift more easily. A fixed retainer is sometimes used to help stabilise them, alongside [gum disease treatment](/services/gum-disease-treatment).

**After some cosmetic work:** if teeth were lined up before veneers or bonding, a retainer may help keep them stable.

There's no age limit. As long as you have teeth that you want to stay where they are, a retainer can help.`,
        ar: `**كل من ينهي علاج التقويم:** سواء ارتديت [التقويم المعدني](/services/metal-braces) أو [التقويم الخزفي](/services/ceramic-braces) أو التقويم الشفاف، فستحتاج إلى مثبّت بعده.

**الأطفال بعد العلاج المبكر:** غالباً ما يحافظ مثبّت أو جهاز تثبيت على نتيجة [علاج التقويم المبكر](/services/early-orthodontic-treatment) حتى تظهر بقية الأسنان الدائمة.

**البالغون الذين ارتدوا التقويم قبل سنوات:** إذا فقدت مثبّتك أو توقفت عن ارتدائه وما زالت أسنانك في وضع جيد، فقد يساعدك مثبّت جديد على إبقائها كذلك.

**مرضى اللثة:** عندما يُفقد جزء من دعم اللثة والعظم، تتحرك الأسنان بسهولة أكبر. ويُستخدم أحياناً مثبّت ثابت للمساعدة في تثبيتها، إلى جانب [علاج أمراض اللثة](/services/gum-disease-treatment).

**بعد بعض العلاجات التجميلية:** إذا رُتبت الأسنان قبل القشور أو الترميم التجميلي، فقد يساعد المثبّت على الحفاظ على استقرارها.

لا يوجد حد للعمر. ما دامت لديك أسنان تريدها أن تبقى في مكانها، فالمثبّت يمكن أن يساعد.`,
      },
    },
    {
      heading: {
        en: "Types of retainer",
        ar: "أنواع المثبتات",
      },
      body: {
        en: `There are two main types, and many people use both.

**Fixed (bonded) retainer:** a thin wire bonded to the back of the front teeth, usually the lower ones and sometimes the upper ones too. It's invisible from the front and works all the time without you having to remember it.

- Pros: always working, nothing to lose
- Cons: takes extra care to clean around, and the wire can come loose

**Clear removable retainer:** a thin, clear tray that fits over your teeth, similar to an aligner. Usually worn at night.

- Pros: easy to clean, almost invisible, protects all the teeth
- Cons: only works when you wear it, and can be lost or damaged

**Wire-and-acrylic retainer:** a removable retainer with a plastic plate and a wire across the front teeth. Durable and adjustable, and a good option for some cases.

**Combination:** a fixed wire behind the front teeth plus a clear retainer at night is a common choice for extra security.

Dr. Nishad Methar will recommend the type that suits your teeth, how much they moved, and your habits.`,
        ar: `هناك نوعان رئيسيان، ويستخدم كثيرون الاثنين معاً.

**المثبّت الثابت (الملصق):** سلك رفيع يُثبّت خلف الأسنان الأمامية، عادةً السفلية وأحياناً العلوية أيضاً. لا يُرى من الأمام، ويعمل طوال الوقت دون أن تحتاج إلى تذكّره.

- المزايا: يعمل دائماً، ولا شيء قد تفقده
- العيوب: يحتاج إلى عناية إضافية في التنظيف حوله، وقد يتخلخل السلك

**المثبّت الشفاف المتحرك:** قالب رقيق شفاف يُركّب فوق أسنانك، يشبه قالب التقويم الشفاف، ويُرتدى عادةً ليلاً.

- المزايا: سهل التنظيف، شبه غير مرئي، ويحمي كل الأسنان
- العيوب: لا يعمل إلا عند ارتدائه، وقد يضيع أو يتلف

**مثبّت السلك والأكريليك:** مثبّت متحرك بصفيحة بلاستيكية وسلك يمر أمام الأسنان الأمامية. متين وقابل للتعديل، وخيار جيد لبعض الحالات.

**الجمع بين النوعين:** سلك ثابت خلف الأسنان الأمامية مع مثبّت شفاف ليلاً خيار شائع لمزيد من الأمان.

سيوصي د. نشاد ميثار بالنوع المناسب لأسنانك، ومدى تحركها، وعاداتك.`,
      },
    },
    {
      heading: {
        en: "How it works at Zaytoon",
        ar: "الخطوات في زيتون",
      },
      body: {
        en: `**After your orthodontic treatment:**

- **Scan:** before or just after your braces come off, we take a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner). No messy impression trays.
- **Fixed retainer:** if you're having one, it's bonded behind your front teeth, usually on the day your braces come off.
- **Removable retainer:** made from your scan and fitted within a short time. Where possible, models are produced in our [3D printing lab](/technology/3d-printing-lab).
- **Instructions:** we explain how often to wear it, how to clean it and what to do if it's lost or damaged.
- **Reviews:** we check your retainers and teeth at follow-up visits, then at your regular dental check-ups.

**For replacements:**

- **Check:** we look at your teeth and current retainer, if you have it.
- **Scan:** a new scan of your teeth as they are now.
- **Fit:** your new retainer is fitted and checked.

Most people wear removable retainers full-time for a short period at first, then move to nights only. Dr. Nishad Methar will give you a wearing plan based on your case.`,
        ar: `**بعد علاج التقويم:**

- **المسح:** قبل إزالة التقويم أو بعدها مباشرة، نأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، دون قوالب طبعات مزعجة.
- **المثبّت الثابت:** إذا كان ضمن خطتك، يُثبّت خلف أسنانك الأمامية، عادةً في يوم إزالة التقويم.
- **المثبّت المتحرك:** يُصنع من المسح ويُركّب خلال فترة قصيرة. وحيثما أمكن، تُنتج النماذج في [مختبر الطباعة ثلاثية الأبعاد](/technology/3d-printing-lab) لدينا.
- **التعليمات:** نشرح لك عدد ساعات الارتداء، وطريقة التنظيف، وما تفعله إذا ضاع المثبّت أو تلف.
- **المراجعات:** نفحص المثبتات وأسنانك في زيارات المتابعة، ثم في فحوصات الأسنان الدورية.

**للمثبتات البديلة:**

- **الفحص:** نفحص أسنانك ومثبّتك الحالي إن كان معك.
- **المسح:** مسح جديد لأسنانك بوضعها الحالي.
- **التركيب:** يُركّب المثبّت الجديد ونتحقق منه.

يرتدي معظم الناس المثبتات المتحركة طوال الوقت لفترة قصيرة في البداية، ثم ليلاً فقط. وسيعطيك د. نشاد ميثار خطة ارتداء بناءً على حالتك.`,
      },
    },
    {
      heading: {
        en: "Looking after your retainer, and why Zaytoon",
        ar: "العناية بالمثبّت، ولماذا زيتون",
      },
      body: {
        en: `**Removable retainers:**

- Brush them gently every day with a soft toothbrush and cool water
- Don't use hot water, which can warp them
- Don't use toothpaste on clear retainers, as it can scratch them and make them cloudy
- Always keep them in their case when they're out of your mouth
- Keep them away from pets, who love to chew them
- Take them out to eat and drink anything other than water

**Fixed retainers:**

- Clean carefully around the wire with interdental brushes or floss threaders
- Avoid biting hard foods with your front teeth
- Check with your tongue now and then that the wire feels smooth and attached

If your removable retainer ever feels tight, wear it more often for a few days, and let us know. That tightness is a sign your teeth have started to move.

Patients choose Zaytoon for retainers because they're part of the plan from the start, not an afterthought. Your retainers are made from a precise digital scan, checked by an orthodontist, and reviewed at your regular visits.

Lost your retainer or noticed your teeth moving? Book a check and we'll get you sorted.`,
        ar: `**المثبتات المتحركة:**

- نظّفها بلطف كل يوم بفرشاة ناعمة وماء بارد
- لا تستخدم الماء الساخن، فقد يشوهها
- لا تستخدم المعجون على المثبتات الشفافة، فقد يخدشها ويجعلها معتمة
- احفظها دائماً في علبتها عندما تكون خارج فمك
- أبعدها عن الحيوانات الأليفة، فهي تحب مضغها
- اخلعها عند الأكل وعند شرب أي شيء غير الماء

**المثبتات الثابتة:**

- نظّف حول السلك بعناية بفرشاة ما بين الأسنان أو خيط الأسنان المخصص
- تجنب قضم الأطعمة الصلبة بأسنانك الأمامية
- تحقق بلسانك من حين لآخر من أن السلك ناعم ومثبت

إذا شعرت يوماً بأن مثبّتك المتحرك مشدود، فارتدِه أكثر لبضعة أيام وأخبرنا. فهذا الشد علامة على أن أسنانك بدأت تتحرك.

يختار المرضى زيتون للمثبتات لأنها جزء من الخطة منذ البداية، وليست أمراً ثانوياً. تُصنع مثبتاتك من مسح رقمي دقيق، ويتحقق منها أخصائي تقويم، وتُراجع في زياراتك الدورية.

فقدت مثبّتك أو لاحظت تحرك أسنانك؟ احجز فحصاً وسنتولى الأمر.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "How long do I need to wear a retainer?", ar: "كم من الوقت سأحتاج إلى ارتداء المثبّت؟" },
      answer: {
        en: "Because teeth can move throughout life, we recommend wearing a retainer long term, usually at night. Dr. Nishad Methar will give you a plan for the first year and beyond.",
        ar: "لأن الأسنان قد تتحرك طوال الحياة، ننصح بارتداء المثبّت على المدى الطويل، عادةً ليلاً. وسيعطيك د. نشاد ميثار خطة للسنة الأولى وما بعدها.",
      },
    },
    {
      question: { en: "What if I lose my retainer?", ar: "ماذا لو فقدت مثبّتي؟" },
      answer: {
        en: "Call us as soon as you can. The longer you go without it, the more your teeth may move. We'll scan your teeth and make a replacement.",
        ar: "اتصل بنا في أسرع وقت ممكن. فكلما طالت مدة بقائك دونه، زاد احتمال تحرك أسنانك. وسنمسح أسنانك ونصنع لك بديلاً.",
      },
    },
    {
      question: { en: "Can a retainer fix teeth that have moved?", ar: "هل يمكن للمثبّت تصحيح الأسنان التي تحركت؟" },
      answer: {
        en: "Sometimes, for very small movements. If your teeth have moved more, you may need a short course of clear aligners first, followed by a new retainer.",
        ar: "أحياناً، في الحركات الصغيرة جداً. أما إذا تحركت أسنانك أكثر، فقد تحتاج أولاً إلى دورة قصيرة من التقويم الشفاف، ثم مثبّت جديد.",
      },
    },
    {
      question: { en: "Is a fixed or removable retainer better?", ar: "أيهما أفضل، المثبّت الثابت أم المتحرك؟" },
      answer: {
        en: "Both work well. Fixed retainers don't rely on you remembering, while removable ones are easier to clean. Many people use both. We'll recommend what suits your teeth.",
        ar: "كلاهما يعمل جيداً. المثبّت الثابت لا يعتمد على تذكّرك، والمتحرك أسهل في التنظيف، ويستخدم كثيرون الاثنين معاً. وسنوصي بما يناسب أسنانك.",
      },
    },
    {
      question: { en: "How much does a retainer cost?", ar: "كم تكلفة المثبّت؟" },
      answer: {
        en: "It depends on the type of retainer. We'll give you the price before anything is made, whether it's part of your treatment plan or a replacement.",
        ar: "تعتمد التكلفة على نوع المثبّت. سنعطيك السعر قبل صنع أي شيء، سواء كان ضمن خطة علاجك أو مثبّتاً بديلاً.",
      },
    },
  ],
};
