import type { LongFormContent } from "./types";

/**
 * Long-form content for the Tooth Bonding service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const toothBondingContent: LongFormContent = {
  summary: {
    en: "Tooth bonding uses tooth-coloured composite resin to repair chips and close small gaps. It's usually done in a single visit, often without drilling or injections, and very little or none of your natural tooth is removed.",
    ar: "يستخدم الترميم التجميلي (البوندينج) مادة الكومبوزيت الراتنجية بلون الأسنان لإصلاح الكسور وإغلاق الفراغات الصغيرة. يتم عادةً في زيارة واحدة، وغالباً دون حفر أو حقن، ولا يُزال من سنك الطبيعية إلا القليل جداً أو لا شيء.",
  },
  facts: [
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 1", ar: "عادةً زيارة واحدة" },
    },
    {
      label: { en: "Time per tooth", ar: "المدة لكل سن" },
      value: { en: "About 30 to 60 minutes", ar: "نحو ٣٠ إلى ٦٠ دقيقة" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Often not needed", ar: "غالباً لا يُحتاج إليه" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: { en: "Chips, small gaps, shape changes", ar: "الكسور، الفراغات الصغيرة، تعديل الشكل" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What tooth bonding is",
        ar: "ما هو الترميم التجميلي",
      },
      body: {
        en: `Tooth bonding, also called composite bonding, is a way of adding tooth-coloured material directly onto your teeth. The material is a composite resin, the same type used for [tooth-colored fillings](/services/tooth-colored-fillings). It comes in many shades, so it can be matched closely to your natural teeth.

Your dentist applies the resin in thin layers, shapes it by hand, hardens each layer with a special light, then polishes it to a natural shine. Because it's built up on the surface, very little or none of your own tooth needs to be removed.

That makes bonding one of the most conservative cosmetic treatments. If you change your mind later, or want to move on to [porcelain veneers](/services/porcelain-veneers), bonding can usually be adjusted, added to or removed.

At Zaytoon, our dentists use bonding both for small repairs and as part of a wider [smile designing](/services/smile-designing) plan. It's often the first thing we suggest when someone wants a noticeable improvement without committing to something permanent.`,
        ar: `الترميم التجميلي، ويُسمى أيضاً ترميم الكومبوزيت، طريقة لإضافة مادة بلون الأسنان مباشرة على أسنانك. هذه المادة راتنج كومبوزيت، من النوع نفسه المستخدم في [الحشوات بلون الأسنان](/services/tooth-colored-fillings). وتتوفر بدرجات لونية كثيرة، فيمكن مطابقتها بدقة مع أسنانك الطبيعية.

يضع طبيبك الراتنج على طبقات رقيقة، ويشكّله يدوياً، ويصلّب كل طبقة بضوء خاص، ثم يلمّعه حتى يكتسب لمعاناً طبيعياً. ولأنه يُبنى على السطح، فلا يحتاج إلى إزالة إلا القليل جداً من سنك أو لا شيء.

وهذا يجعل الترميم التجميلي من أكثر العلاجات التجميلية محافظة على الأسنان. فإذا غيرت رأيك لاحقاً، أو أردت الانتقال إلى [قشور البورسلين](/services/porcelain-veneers)، فيمكن عادةً تعديله أو الإضافة إليه أو إزالته.

في زيتون يستخدم أطباؤنا الترميم التجميلي للإصلاحات الصغيرة، وكجزء من خطة أوسع لـ[تصميم الابتسامة](/services/smile-designing). وغالباً ما يكون أول ما نقترحه عندما يريد شخص تحسناً واضحاً دون الالتزام بشيء دائم.`,
      },
    },
    {
      heading: {
        en: "What bonding can fix",
        ar: "ما الذي يعالجه الترميم التجميلي",
      },
      body: {
        en: `Bonding is useful for a wide range of small cosmetic problems:

- **Chipped or broken edges:** on the front teeth, from a fall, sport or biting something hard
- **Small gaps:** between teeth, including the gap between the two front teeth
- **Uneven or short teeth:** where one tooth is shorter or a different shape from the rest
- **Worn edges:** from grinding or years of wear
- **Discoloured patches:** small stains or white spots that whitening doesn't remove
- **Small-looking teeth:** such as narrow side teeth, which can be built up to match
- **Exposed roots:** where the gum has pulled back, to cover sensitive areas

Signs bonding might help:

- A small chip you can feel with your tongue
- A gap you'd like to close without braces
- One tooth that looks out of place in an otherwise good smile
- You want a change, but aren't ready for veneers

Bonding works best for small to moderate changes. For heavy staining, large shape changes across many teeth, or teeth under heavy biting force, porcelain veneers or [dental crowns](/services/dental-crowns) may last longer. We'll tell you honestly which is the better fit.`,
        ar: `يفيد الترميم التجميلي في مجموعة واسعة من المشكلات التجميلية الصغيرة:

- **الحواف المكسورة أو المثلومة:** في الأسنان الأمامية، بسبب سقوط أو رياضة أو قضم شيء صلب
- **الفراغات الصغيرة:** بين الأسنان، بما فيها الفراغ بين السنين الأماميتين
- **الأسنان غير المتساوية أو القصيرة:** عندما تكون سن أقصر من البقية أو بشكل مختلف
- **الحواف المتآكلة:** بسبب الصرير أو سنوات من الاستخدام
- **البقع المتغيرة اللون:** تصبغات صغيرة أو بقع بيضاء لا يزيلها التبييض
- **الأسنان التي تبدو صغيرة:** مثل الأسنان الجانبية الضيقة، التي يمكن بناؤها لتتناسق مع البقية
- **الجذور المكشوفة:** عند انحسار اللثة، لتغطية المناطق الحساسة

علامات تدل على أن الترميم التجميلي قد يفيدك:

- كسر صغير تشعر به بلسانك
- فراغ تريد إغلاقه دون تقويم
- سن واحدة تبدو في غير مكانها في ابتسامة جيدة عموماً
- تريد تغييراً، لكنك لست مستعداً للقشور

ينجح الترميم التجميلي أكثر مع التغييرات الصغيرة إلى المتوسطة. أما في حالات التصبغ الشديد، أو تغيير الشكل الكبير في أسنان كثيرة، أو الأسنان التي تتحمل قوة عض كبيرة، فقد تدوم قشور البورسلين أو [التيجان](/services/dental-crowns) أطول. وسنخبرك بصراحة أيهما أنسب.`,
      },
    },
    {
      heading: {
        en: "Who bonding is for",
        ar: "لمن يناسب الترميم التجميلي",
      },
      body: {
        en: `Bonding suits a wide range of people because it's gentle and doesn't need much, if any, tooth removal.

**Teens:** bonding is often the best choice for younger patients with a chipped front tooth or small gap, since their teeth and gums are still settling. It can be updated later as they grow.

**Adults:** a popular way to fix a chip or close a gap without a long-term commitment.

**After orthodontics:** small gaps or uneven edges left after braces or [clear aligners](/services/clear-aligners) can be finished off with bonding.

**Before veneers:** some people try bonding first to see how a new shape feels.

**People with healthy teeth and gums:** decay and gum inflammation should be treated first, so the bonding attaches to a clean, healthy surface.

Bonding may not be the best option if:

- You grind your teeth heavily, without a [night guard](/services/night-guards)
- You want a big colour change across many teeth
- The tooth has a large filling or is badly broken, which may need a crown instead

If you're planning [teeth whitening](/services/teeth-whitening), do it before bonding. Composite doesn't whiten, so we match it to your new shade.`,
        ar: `يناسب الترميم التجميلي شريحة واسعة من الناس لأنه لطيف ولا يحتاج إلى إزالة إلا القليل من السن، إن احتاج إلى ذلك أصلاً.

**المراهقون:** غالباً ما يكون الخيار الأفضل للمرضى الأصغر سناً الذين لديهم سن أمامية مكسورة أو فراغ صغير، لأن أسنانهم ولثتهم ما زالت تستقر. ويمكن تحديثه لاحقاً مع نموهم.

**البالغون:** طريقة شائعة لإصلاح كسر أو إغلاق فراغ دون التزام طويل الأمد.

**بعد التقويم:** يمكن إنهاء الفراغات الصغيرة أو الحواف غير المتساوية المتبقية بعد التقويم الثابت أو [التقويم الشفاف](/services/clear-aligners) بالترميم التجميلي.

**قبل القشور:** يجرب بعض الناس الترميم التجميلي أولاً ليروا شعورهم تجاه الشكل الجديد.

**أصحاب الأسنان واللثة السليمة:** يجب علاج التسوس والتهاب اللثة أولاً، حتى يلتصق الترميم بسطح نظيف وسليم.

قد لا يكون الترميم التجميلي الخيار الأفضل إذا:

- كنت تصر على أسنانك بشدة دون [واقي أسنان ليلي](/services/night-guards)
- كنت تريد تغييراً كبيراً في لون أسنان كثيرة
- كانت السن تحتوي على حشوة كبيرة أو مكسورة بشدة، فقد تحتاج إلى تاج بدلاً من ذلك

إذا كنت تخطط لـ[تبييض الأسنان](/services/teeth-whitening)، فقم به قبل الترميم. فالكومبوزيت لا يتأثر بالتبييض، ونحن نطابقه مع لونك الجديد.`,
      },
    },
    {
      heading: {
        en: "Bonding options",
        ar: "خيارات الترميم التجميلي",
      },
      body: {
        en: `**Edge bonding:** repairs a chip or evens out the length of one or more teeth. Often done in under an hour per tooth.

**Gap closure:** composite is added to the sides of the teeth to close small spaces. We plan this carefully so the teeth don't end up looking too wide.

**Composite veneers:** a thin layer of composite covering the whole front surface of a tooth. They can change colour and shape in one visit, without the lab time of porcelain. They're less stain-resistant than porcelain and may need polishing or touching up over time.

**Reshaping and contouring:** small changes to the shape of teeth, sometimes combined with gentle polishing of the enamel.

**Covering exposed roots:** bonding over sensitive root surfaces where the gum has receded.

**Bonding or porcelain?** Bonding is quicker and gentler on your teeth. Porcelain lasts longer and resists staining better. Many people start with bonding and decide later whether they want porcelain.

For bigger changes, we may use [digital smile design](/technology/digital-smile-design) to plan the new shape before starting.`,
        ar: `**ترميم الحواف:** يصلح الكسر أو يسوّي طول سن أو أكثر. ويتم غالباً في أقل من ساعة لكل سن.

**إغلاق الفراغات:** يُضاف الكومبوزيت إلى جوانب الأسنان لإغلاق المسافات الصغيرة. ونخطط لذلك بعناية حتى لا تبدو الأسنان عريضة أكثر من اللازم.

**قشور الكومبوزيت:** طبقة رقيقة من الكومبوزيت تغطي الواجهة الأمامية للسن بالكامل. يمكنها تغيير اللون والشكل في زيارة واحدة، دون انتظار المختبر كما في البورسلين. لكنها أقل مقاومة للتصبغ من البورسلين، وقد تحتاج إلى تلميع أو تجديد مع الوقت.

**إعادة التشكيل والتحديد:** تغييرات صغيرة في شكل الأسنان، أحياناً مع تلميع لطيف للمينا.

**تغطية الجذور المكشوفة:** ترميم أسطح الجذور الحساسة حيث انحسرت اللثة.

**الترميم التجميلي أم البورسلين؟** الترميم التجميلي أسرع وألطف على أسنانك، أما البورسلين فيدوم أطول ويقاوم التصبغ بشكل أفضل. ويبدأ كثيرون بالترميم التجميلي ثم يقررون لاحقاً ما إذا كانوا يريدون البورسلين.

للتغييرات الأكبر، قد نستخدم [تصميم الابتسامة الرقمي](/technology/digital-smile-design) للتخطيط للشكل الجديد قبل البدء.`,
      },
    },
    {
      heading: {
        en: "How bonding works at Zaytoon",
        ar: "خطوات الترميم التجميلي في زيتون",
      },
      body: {
        en: `Here's what usually happens:

- **Consultation:** we look at the teeth you'd like to change and talk about what you want. For bigger changes, we may take photos or a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner) to plan the shape.
- **Shade matching:** we choose the composite shade with you in natural light, sometimes layering a few shades for a realistic look.
- **Preparation:** the tooth surface is cleaned and gently roughened so the resin can bond. Usually no injection is needed, unless we're repairing a larger break or working near the nerve.
- **Building up:** the resin is applied in thin layers, shaped by hand and hardened with a blue light.
- **Shaping and polishing:** we refine the shape, check your bite, and polish the surface to a natural shine.
- **Final check:** you look in the mirror, and we make any small adjustments.

A single tooth usually takes 30 to 60 minutes. Several teeth can often be done in one longer visit. You can eat and drink normally straight afterwards, though we'll suggest going easy on strongly coloured food for the first day or two.`,
        ar: `هذا ما يحدث عادةً:

- **الاستشارة:** ننظر إلى الأسنان التي تريد تغييرها ونتحدث عما تريده. وللتغييرات الأكبر، قد نلتقط صوراً أو نأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner) للتخطيط للشكل.
- **مطابقة اللون:** نختار لون الكومبوزيت معك تحت ضوء طبيعي، وأحياناً نجمع عدة درجات على طبقات للحصول على مظهر واقعي.
- **التحضير:** يُنظّف سطح السن ويُخشّن بلطف حتى يلتصق الراتنج. ولا نحتاج عادةً إلى حقن، إلا إذا كنا نصلح كسراً أكبر أو نعمل قرب العصب.
- **البناء:** يوضع الراتنج على طبقات رقيقة، ويُشكّل يدوياً، ويُصلّب بضوء أزرق.
- **التشكيل والتلميع:** نضبط الشكل، ونتحقق من عضتك، ونلمّع السطح حتى يكتسب لمعاناً طبيعياً.
- **الفحص النهائي:** تنظر في المرآة، ونجري أي تعديلات صغيرة.

تستغرق السن الواحدة عادةً من ٣٠ إلى ٦٠ دقيقة، ويمكن غالباً إنجاز عدة أسنان في زيارة واحدة أطول. ويمكنك الأكل والشرب بشكل طبيعي مباشرة بعد ذلك، مع أننا ننصح بالتخفيف من الأطعمة ذات الألوان القوية في اليوم أو اليومين الأولين.`,
      },
    },
    {
      heading: {
        en: "Caring for bonding, and why Zaytoon",
        ar: "العناية بالترميم التجميلي، ولماذا زيتون",
      },
      body: {
        en: `Composite is strong, but it's not as hard as natural enamel or porcelain. A few habits help it last:

- **Don't bite hard things:** with bonded teeth, like ice, nails, pens or bottle tops
- **Go easy on staining foods and drinks:** coffee, tea, cola, curry and smoking can discolour composite over time. Rinse with water afterwards.
- **Brush twice a day:** with a non-abrasive toothpaste, and clean between your teeth
- **Wear a night guard:** if you grind your teeth
- **Keep up your cleans:** a professional polish at your [scale and polish](/services/teeth-scaling-polishing) visits keeps bonding looking fresh

Bonding usually lasts several years before it needs polishing, repairing or replacing. Small chips can usually be fixed in a quick visit, without redoing the whole tooth.

Patients choose Zaytoon for bonding because our dentists take time over the shade and shape, building the resin up by hand for a natural look. We'll also tell you honestly if a different option would serve you better.

Got a chip or gap that bothers you? Book a consultation and we'll show you what bonding can do.`,
        ar: `الكومبوزيت قوي، لكنه ليس بصلابة المينا الطبيعية أو البورسلين. بعض العادات تساعده على الدوام:

- **لا تقضم الأشياء الصلبة:** بالأسنان المرممة، مثل الثلج أو الأظافر أو الأقلام أو أغطية الزجاجات
- **قلّل من الأطعمة والمشروبات الصابغة:** القهوة والشاي والمشروبات الغازية الداكنة والكاري والتدخين قد تغير لون الكومبوزيت مع الوقت، فاشطف فمك بالماء بعدها
- **نظّف أسنانك مرتين يومياً:** بمعجون غير خشن، ونظّف ما بين أسنانك
- **ارتدِ واقي الأسنان الليلي:** إذا كنت تصر على أسنانك
- **التزم بالتنظيف الدوري:** يحافظ التلميع الاحترافي في زيارات [تنظيف الجير والتلميع](/services/teeth-scaling-polishing) على مظهر الترميم

يدوم الترميم التجميلي عادةً عدة سنوات قبل أن يحتاج إلى تلميع أو إصلاح أو استبدال. ويمكن عادةً إصلاح الكسور الصغيرة في زيارة سريعة، دون إعادة السن بالكامل.

يختار المرضى زيتون للترميم التجميلي لأن أطباءنا يمنحون اللون والشكل وقتهما، ويبنون الراتنج يدوياً لمظهر طبيعي. وسنخبرك بصراحة أيضاً إذا كان خيار آخر سيخدمك بشكل أفضل.

لديك كسر أو فراغ يزعجك؟ احجز استشارتك وسنريك ما يمكن أن يحققه الترميم التجميلي.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does bonding damage my teeth?", ar: "هل يضر الترميم التجميلي بأسناني؟" },
      answer: {
        en: "No. Very little or none of your tooth is removed. The surface is only lightly roughened so the resin can stick, and bonding can usually be removed or changed later.",
        ar: "لا. لا يُزال من سنك إلا القليل جداً أو لا شيء. يُخشّن السطح قليلاً فقط حتى يلتصق الراتنج، ويمكن عادةً إزالة الترميم أو تغييره لاحقاً.",
      },
    },
    {
      question: { en: "Does it hurt?", ar: "هل هو مؤلم؟" },
      answer: {
        en: "Most bonding is painless and doesn't need an injection. If we're repairing a deeper break, we may numb the tooth first.",
        ar: "معظم حالات الترميم التجميلي لا تسبب ألماً ولا تحتاج إلى حقن. وإذا كنا نصلح كسراً أعمق، فقد نخدّر السن أولاً.",
      },
    },
    {
      question: { en: "How long does bonding last?", ar: "كم يدوم الترميم التجميلي؟" },
      answer: {
        en: "Usually several years, depending on where it is and your habits. It may need polishing or touching up over time, which is quick and simple.",
        ar: "عادةً عدة سنوات، حسب مكانه وعاداتك. وقد يحتاج إلى تلميع أو تجديد مع الوقت، وهذا سريع وبسيط.",
      },
    },
    {
      question: { en: "Can bonding be whitened?", ar: "هل يمكن تبييض الترميم التجميلي؟" },
      answer: {
        en: "No. Composite keeps the shade it was made in. If you'd like whiter teeth, whiten first and we'll match the bonding to your new shade.",
        ar: "لا. يحتفظ الكومبوزيت باللون الذي صُنع به. إذا أردت أسناناً أكثر بياضاً، فبيّضها أولاً وسنطابق الترميم مع لونك الجديد.",
      },
    },
    {
      question: { en: "How much does tooth bonding cost?", ar: "كم تكلفة الترميم التجميلي؟" },
      answer: {
        en: "It depends on how many teeth are treated and how much composite is needed. We'll give you a price at your consultation.",
        ar: "تعتمد التكلفة على عدد الأسنان وكمية الكومبوزيت المطلوبة. سنعطيك السعر في الاستشارة.",
      },
    },
  ],
};
