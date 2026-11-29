import type { LongFormContent } from "./types";

/**
 * Long-form content for the Teeth Whitening service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const teethWhiteningContent: LongFormContent = {
  summary: {
    en: "Professional teeth whitening lightens the natural colour of your teeth safely, under a dentist's supervision. You can whiten in the clinic in a single visit, at home with custom trays over a couple of weeks, or combine both. We check your teeth and gums first, so the result is even and the process is as comfortable as possible.",
    ar: "يفتّح التبييض الاحترافي لون أسنانك الطبيعي بأمان وتحت إشراف طبيب الأسنان. يمكنك التبييض في العيادة خلال زيارة واحدة، أو في المنزل بقوالب مخصصة خلال أسبوعين تقريباً، أو الجمع بينهما. نفحص أسنانك ولثتك أولاً حتى تكون النتيجة متجانسة والعملية مريحة قدر الإمكان.",
  },
  facts: [
    {
      label: { en: "In-clinic session", ar: "جلسة العيادة" },
      value: { en: "About 1 to 2 hours", ar: "نحو ساعة إلى ساعتين" },
    },
    {
      label: { en: "At-home course", ar: "التبييض المنزلي" },
      value: { en: "Usually 1 to 2 weeks", ar: "عادةً من أسبوع إلى أسبوعين" },
    },
    {
      label: { en: "Options", ar: "الخيارات" },
      value: { en: "In-clinic, take-home or both", ar: "في العيادة، في المنزل، أو كلاهما" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: {
        en: "Yellowing and everyday stains",
        ar: "الاصفرار والتصبغات اليومية",
      },
    },
  ],
  sections: [
    {
      heading: {
        en: "How teeth whitening works",
        ar: "كيف يعمل تبييض الأسنان",
      },
      body: {
        en: `Teeth darken over time for two main reasons. Stains from things like coffee, tea and smoking build up on and inside the enamel, and the layer under the enamel naturally gets a little darker and more yellow with age.

Professional whitening uses a peroxide gel that breaks down those stain molecules inside the tooth. The tooth itself isn't bleached away or thinned. The colour inside it simply becomes lighter.

Professional whitening is stronger and better controlled than shop products. We use gels at strengths that should only be used under a dentist's care, we protect your gums during treatment, and custom trays make sure the gel stays on your teeth and off your gums.

Whitening only changes natural tooth colour. Fillings, crowns, veneers and bonding stay the shade they are, which is why we always check what's already in your mouth before you start.`,
        ar: `تصبح الأسنان أغمق مع الوقت لسببين رئيسيين: تتراكم التصبغات الناتجة عن القهوة والشاي والتدخين على المينا وداخلها، وتصبح الطبقة الموجودة تحت المينا أغمق وأكثر اصفراراً بشكل طبيعي مع التقدم في العمر.

يستخدم التبييض الاحترافي جلاً يحتوي على البيروكسيد يفكك جزيئات التصبغ داخل السن. لا تُزال أي طبقة من السن ولا تصبح أرق، بل يصبح اللون بداخلها أفتح فقط.

التبييض الاحترافي أقوى وأكثر دقة من المنتجات التجارية. نستخدم جلاً بتركيزات لا يجوز استخدامها إلا تحت إشراف طبيب الأسنان، ونحمي لثتك أثناء العلاج، وتضمن القوالب المخصصة بقاء الجل على الأسنان بعيداً عن اللثة.

يغير التبييض لون الأسنان الطبيعية فقط. أما الحشوات والتيجان والقشور والترميمات التجميلية فتبقى على لونها، ولهذا نتحقق دائماً مما هو موجود في فمك قبل أن تبدأ.`,
      },
    },
    {
      heading: {
        en: "What whitening can and can't fix",
        ar: "ما يمكن للتبييض علاجه وما لا يمكنه",
      },
      body: {
        en: `Whitening works well for:

- **Yellowing with age:** the most common reason people whiten, and it usually responds well
- **Everyday stains:** from coffee, tea, smoking and foods with strong colour
- **A dull overall shade:** teeth that just look less bright than you'd like

It's less predictable for:

- **Grey or blue-grey teeth:** often linked to certain medicines taken in childhood. They can lighten, but more slowly and less evenly.
- **White spots or patches:** whitening can make them look more obvious at first, though they often blend in as the rest of the tooth lightens.
- **One dark tooth:** a tooth that darkened after an injury or nerve treatment may need whitening from the inside, or a veneer or crown.

And it doesn't change:

- The colour of fillings, crowns, veneers or bonding
- The shape, size or position of your teeth

If your main concern is the shape of your teeth or a single dark tooth, [porcelain veneers](/services/porcelain-veneers) or [tooth bonding](/services/tooth-bonding) may suit you better. We'll tell you what to expect before you begin.`,
        ar: `ينجح التبييض جيداً مع:

- **الاصفرار الناتج عن التقدم في العمر:** السبب الأكثر شيوعاً للتبييض، ويستجيب له جيداً عادةً
- **التصبغات اليومية:** من القهوة والشاي والتدخين والأطعمة ذات الألوان القوية
- **اللون الباهت عموماً:** أسنان تبدو أقل إشراقاً مما تريد

نتائجه أقل قابلية للتوقع مع:

- **الأسنان الرمادية أو الرمادية المائلة للزرقة:** ترتبط غالباً ببعض الأدوية التي أُخذت في الطفولة. يمكن تفتيحها، لكن ببطء أكبر وبشكل أقل تجانساً.
- **البقع البيضاء:** قد يجعلها التبييض أوضح في البداية، لكنها غالباً تندمج مع بقية السن عندما يفتح لونها.
- **سن واحدة داكنة:** السن التي أصبحت داكنة بعد إصابة أو علاج للعصب قد تحتاج إلى تبييض من الداخل، أو إلى قشرة أو تاج.

ولا يغير التبييض:

- لون الحشوات أو التيجان أو القشور أو الترميمات التجميلية
- شكل الأسنان أو حجمها أو موضعها

إذا كان ما يزعجك هو شكل أسنانك أو سن واحدة داكنة، فقد تناسبك [قشور البورسلين](/services/porcelain-veneers) أو [الترميم التجميلي](/services/tooth-bonding) أكثر. سنخبرك بما تتوقعه قبل أن تبدأ.`,
      },
    },
    {
      heading: {
        en: "Who it's for, and when to wait",
        ar: "لمن يناسب التبييض، ومتى يُفضّل الانتظار",
      },
      body: {
        en: `Whitening suits most adults with healthy teeth and gums who'd like a lighter shade.

**Age:** we usually recommend waiting until at least the mid to late teens, once the adult teeth have fully developed. Younger teeth have larger nerves and tend to be more sensitive.

**Check-up and clean first:** whitening works best on clean teeth. If you're due a check-up, we'll do that first, and a [scaling and polishing](/services/teeth-scaling-polishing) session often lifts surface stains on its own.

**Fix problems first:** cavities, leaky fillings, cracked teeth and gum recession should be treated before whitening. Gel getting into a cavity or onto exposed roots can cause real discomfort.

**When to hold off:**

- During pregnancy or while breastfeeding, as a precaution
- If you have very sensitive teeth that haven't been looked at yet
- If you're planning new crowns or veneers soon, in which case whiten first and match the new work to your new shade

Planning [smile designing](/services/smile-designing) or veneers? Whitening is usually the first step, so everything that follows can be matched to your lighter teeth.`,
        ar: `يناسب التبييض معظم البالغين أصحاب الأسنان واللثة السليمة الذين يرغبون في لون أفتح.

**العمر:** ننصح عادةً بالانتظار حتى منتصف أو أواخر سن المراهقة على الأقل، بعد اكتمال نمو الأسنان الدائمة. فالأسنان الأصغر عمراً لها أعصاب أكبر وتكون أكثر حساسية.

**الفحص والتنظيف أولاً:** ينجح التبييض أكثر على الأسنان النظيفة. إذا كان موعد فحصك قد حان فسنبدأ به، وغالباً ما تزيل جلسة [تنظيف الجير والتلميع](/services/teeth-scaling-polishing) التصبغات السطحية وحدها.

**عالج المشكلات أولاً:** يجب علاج التسوس والحشوات المتسربة والأسنان المتشققة وانحسار اللثة قبل التبييض. وصول الجل إلى تجويف أو إلى جذور مكشوفة قد يسبب انزعاجاً حقيقياً.

**متى يُفضّل التأجيل:**

- أثناء الحمل أو الرضاعة، من باب الاحتياط
- إذا كانت أسنانك شديدة الحساسية ولم تُفحص بعد
- إذا كنت تخطط لتيجان أو قشور جديدة قريباً، وفي هذه الحالة بيّض أولاً ثم طابق العلاج الجديد مع لونك الجديد

تخطط لـ[تصميم الابتسامة](/services/smile-designing) أو القشور؟ التبييض هو الخطوة الأولى عادةً، حتى يُطابق كل ما يليه لون أسنانك الأفتح.`,
      },
    },
    {
      heading: {
        en: "Your whitening options",
        ar: "خيارات التبييض",
      },
      body: {
        en: `We offer two professional approaches, and many people use them together.

**In-clinic whitening:** done in one visit of about 1 to 2 hours. We protect your gums and lips, apply a stronger whitening gel to your teeth in a few rounds, and check the shade as we go. It's the fastest way to see a noticeable change, which makes it popular before an event.

**Take-home whitening:** we scan your teeth and make custom trays that fit closely. You wear them with a gentler gel at home, usually for a set time each day or overnight, over 1 to 2 weeks. It's slower, but the result tends to be very even and you control the pace.

**Combined:** an in-clinic session to get things started, followed by take-home trays to finish and top up later. This gives you a quick change and a way to keep it.

**Internal whitening:** for a single tooth that has darkened after root canal treatment, whitening gel can be placed inside the tooth itself. We'll explain if this applies to you.

A word on shop kits and strips: they use weaker gels and one-size trays, so results are often patchy and gel can irritate the gums. Professional whitening is safer and more predictable.`,
        ar: `نقدم طريقتين احترافيتين، ويجمع كثيرون بينهما.

**التبييض في العيادة:** يتم في زيارة واحدة تستغرق نحو ساعة إلى ساعتين. نحمي لثتك وشفتيك، ونضع جل تبييض أقوى على أسنانك على عدة مراحل، ونتابع اللون أثناء ذلك. إنه أسرع طريق لرؤية تغيير ملحوظ، ولهذا يحظى بشعبية قبل المناسبات.

**التبييض المنزلي:** نمسح أسنانك ونصنع قوالب مخصصة تلائمها بدقة. ترتديها مع جل ألطف في المنزل، عادةً لمدة محددة كل يوم أو طوال الليل، على مدى أسبوع إلى أسبوعين. هذه الطريقة أبطأ، لكن النتيجة تكون متجانسة جداً عادةً، وتتحكم أنت في وتيرتها.

**الجمع بين الطريقتين:** جلسة في العيادة للبداية، ثم قوالب منزلية لإكمال النتيجة وتجديدها لاحقاً. تمنحك هذه الطريقة تغييراً سريعاً ووسيلة للحفاظ عليه.

**التبييض الداخلي:** لسن واحدة أصبحت داكنة بعد علاج العصب، يمكن وضع جل التبييض داخل السن نفسها. وسنشرح لك ذلك إن كان ينطبق عليك.

كلمة عن العبوات والشرائط التجارية: تستخدم جلاً أضعف وقوالب بمقاس واحد، لذا تأتي النتائج غالباً غير متجانسة وقد يهيّج الجل اللثة. التبييض الاحترافي أكثر أماناً وأوضح نتيجة.`,
      },
    },
    {
      heading: {
        en: "How whitening works at Zaytoon",
        ar: "خطوات التبييض في زيتون",
      },
      body: {
        en: `Here's the usual process:

- **Check and shade record:** we examine your teeth and gums, check any existing fillings or crowns, and record your starting shade so you can see the difference.
- **Clean if needed:** a professional clean removes surface stains and tartar so the gel can work evenly.
- **In-clinic session:** if you've chosen it, we protect your gums and apply the gel in rounds, checking your comfort throughout.
- **Custom trays:** for take-home whitening, we scan your teeth with our [intraoral 3D scanner](/technology/intraoral-3d-scanner) and make trays that fit your teeth. We show you how much gel to use and how long to wear them.
- **Follow-up:** we compare your new shade with where you started and talk about how to keep it.

An in-clinic session takes about 1 to 2 hours. A take-home course usually runs 1 to 2 weeks. Most people see a clear change, though how light your teeth go depends on their natural colour and the type of staining. We'll give you an honest idea at your first visit.`,
        ar: `هذه هي الخطوات المعتادة:

- **الفحص وتسجيل اللون:** نفحص أسنانك ولثتك، ونتحقق من أي حشوات أو تيجان موجودة، ونسجل لونك الحالي حتى ترى الفرق لاحقاً.
- **التنظيف عند الحاجة:** يزيل التنظيف الاحترافي التصبغات السطحية والجير حتى يعمل الجل بشكل متجانس.
- **جلسة العيادة:** إذا اخترتها، نحمي لثتك ونضع الجل على مراحل، مع التأكد من راحتك طوال الوقت.
- **القوالب المخصصة:** للتبييض المنزلي، نمسح أسنانك بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) ونصنع قوالب تلائم أسنانك. ونوضح لك كمية الجل المناسبة ومدة ارتداء القوالب.
- **المتابعة:** نقارن لونك الجديد بلونك في البداية، ونتحدث عن طريقة الحفاظ عليه.

تستغرق جلسة العيادة نحو ساعة إلى ساعتين، ويمتد التبييض المنزلي عادةً من أسبوع إلى أسبوعين. يرى معظم الناس تغييراً واضحاً، لكن درجة التفتيح تعتمد على لون أسنانك الطبيعي ونوع التصبغ. وسنعطيك فكرة صادقة في زيارتك الأولى.`,
      },
    },
    {
      heading: {
        en: "Aftercare, sensitivity and why Zaytoon",
        ar: "العناية بعد التبييض، والحساسية، ولماذا زيتون",
      },
      body: {
        en: `Some sensitivity during or after whitening is common. It usually feels like brief twinges with cold drinks and fades within a day or two of stopping. Using a sensitivity toothpaste for a couple of weeks beforehand can help, and with take-home trays you can space out sessions if your teeth feel tender. If you already have [tooth sensitivity](/services/tooth-sensitivity-treatment), tell us before you start.

To keep your result looking fresh:

- For the first 48 hours, go easy on coffee, tea, cola, red sauces and smoking, while your teeth are more prone to picking up stain
- Rinse with water after dark drinks
- Keep brushing twice a day and come in for regular cleans
- Use your take-home trays for a short top-up every few months, if we've made them for you

Whitening isn't permanent. How long it lasts depends mostly on your diet and habits, and occasional top-ups keep it going.

Patients choose Zaytoon for whitening because we check first and whiten second. Your teeth and gums are examined, your trays are made for your mouth, and our dentists will tell you honestly what result to expect.

Want a brighter smile? Book a consultation and we'll find the right option for you.`,
        ar: `من الشائع الشعور ببعض الحساسية أثناء التبييض أو بعده. تكون عادةً وخزات قصيرة مع المشروبات الباردة، وتزول خلال يوم أو يومين من التوقف. قد يساعد استخدام معجون للأسنان الحساسة لأسبوعين قبل البدء، ومع القوالب المنزلية يمكنك المباعدة بين الجلسات إذا شعرت بأن أسنانك حساسة. وإذا كنت تعاني أصلاً من [حساسية الأسنان](/services/tooth-sensitivity-treatment)، فأخبرنا قبل أن تبدأ.

للحفاظ على نتيجتك:

- في أول ٤٨ ساعة، قلّل من القهوة والشاي والمشروبات الغازية الداكنة والصلصات الحمراء والتدخين، لأن أسنانك تكون أكثر قابلية للتصبغ
- اشطف فمك بالماء بعد المشروبات الداكنة
- استمر في تنظيف أسنانك مرتين يومياً، والتزم بالتنظيف الدوري في العيادة
- استخدم قوالبك المنزلية لتجديد قصير كل بضعة أشهر، إذا كنا قد صنعناها لك

التبييض ليس دائماً. تعتمد مدة بقائه في الغالب على نظامك الغذائي وعاداتك، والتجديد من حين لآخر يحافظ عليه.

يختار المرضى زيتون للتبييض لأننا نفحص أولاً ثم نبيّض. تُفحص أسنانك ولثتك، وتُصنع قوالبك لفمك أنت، وسيخبرك أطباؤنا بصراحة بالنتيجة التي يمكنك توقعها.

تريد ابتسامة أكثر إشراقاً؟ احجز استشارتك وسنجد الخيار المناسب لك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does whitening damage your teeth?", ar: "هل يضر التبييض بالأسنان؟" },
      answer: {
        en: "Professional whitening under a dentist's supervision is considered safe for healthy teeth. It lightens the colour inside the tooth without wearing away enamel. Sensitivity is the most common side effect, and it's usually short-lived.",
        ar: "يُعد التبييض الاحترافي تحت إشراف طبيب الأسنان آمناً للأسنان السليمة. فهو يفتح اللون داخل السن دون أن يُضعف المينا. الحساسية هي الأثر الجانبي الأكثر شيوعاً، وتكون عادةً مؤقتة.",
      },
    },
    {
      question: { en: "How long does whitening last?", ar: "كم تدوم نتيجة التبييض؟" },
      answer: {
        en: "It varies from person to person, mostly depending on what you eat, drink and whether you smoke. Occasional top-ups with your take-home trays help it last longer.",
        ar: "تختلف من شخص لآخر، وتعتمد في الغالب على ما تأكله وتشربه وعلى التدخين. التجديد من حين لآخر بالقوالب المنزلية يساعد على إطالة مدتها.",
      },
    },
    {
      question: { en: "Will whitening work on my crowns or fillings?", ar: "هل يؤثر التبييض على التيجان أو الحشوات؟" },
      answer: {
        en: "No. Whitening only changes natural tooth colour. If you have visible fillings or crowns, they may need replacing afterwards to match your new shade, and we'll talk about that first.",
        ar: "لا. يغير التبييض لون الأسنان الطبيعية فقط. إذا كانت لديك حشوات أو تيجان ظاهرة فقد تحتاج إلى تغييرها بعد التبييض لتطابق لونك الجديد، وسنناقش ذلك معك أولاً.",
      },
    },
    {
      question: { en: "Is whitening painful?", ar: "هل التبييض مؤلم؟" },
      answer: {
        en: "It shouldn't be painful. Some people feel short twinges of sensitivity, which usually fade within a day or two. We can adjust the strength or timing if your teeth feel tender.",
        ar: "لا يُفترض أن يكون مؤلماً. يشعر بعض الناس بوخزات حساسية قصيرة تزول عادةً خلال يوم أو يومين. ويمكننا تعديل قوة الجل أو مدته إذا شعرت بحساسية.",
      },
    },
    {
      question: { en: "How much does teeth whitening cost?", ar: "كم تكلفة تبييض الأسنان؟" },
      answer: {
        en: "It depends on whether you choose in-clinic, take-home or both. We'll give you the price at your consultation once we've checked your teeth.",
        ar: "تعتمد التكلفة على اختيارك بين التبييض في العيادة أو في المنزل أو كليهما. سنعطيك السعر في الاستشارة بعد فحص أسنانك.",
      },
    },
  ],
};
