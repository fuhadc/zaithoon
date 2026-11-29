import type { LongFormContent } from "./types";

/**
 * Long-form content for the Gum Contouring service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const gumContouringContent: LongFormContent = {
  summary: {
    en: "Gum contouring reshapes the gum line so your teeth look more even and in proportion. It's often used to reduce a gummy smile or even out an uneven gum line. We usually use a dental laser, which means less bleeding and quicker healing for most patients.",
    ar: "يعيد تشكيل اللثة رسم خط اللثة حتى تبدو أسنانك أكثر تساوياً وتناسقاً. ويُستخدم غالباً لتقليل الابتسامة اللثوية أو تسوية خط لثة غير متساوٍ. نستخدم عادةً ليزر الأسنان، مما يعني نزيفاً أقل وشفاءً أسرع لمعظم المرضى.",
  },
  facts: [
    {
      label: { en: "Procedure time", ar: "مدة الإجراء" },
      value: { en: "About 30 to 90 minutes", ar: "نحو ٣٠ إلى ٩٠ دقيقة" },
    },
    {
      label: { en: "Method", ar: "الطريقة" },
      value: { en: "Usually laser", ar: "عادةً بالليزر" },
    },
    {
      label: { en: "Healing", ar: "الشفاء" },
      value: { en: "Usually 1 to 2 weeks", ar: "عادةً من أسبوع إلى أسبوعين" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local", ar: "موضعي" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What gum contouring is",
        ar: "ما هو تشكيل اللثة",
      },
      body: {
        en: `Your gum line is the frame around your teeth. If it sits too low, is uneven, or covers too much of some teeth, your smile can look gummy or lopsided even when your teeth are healthy and straight.

Gum contouring, also called gum reshaping or gingivoplasty, gently removes or reshapes a small amount of gum tissue to create a more even, balanced line. Teeth can look longer and better in proportion, and the smile can look more symmetrical.

At Zaytoon, our dentists usually do this with our [dental laser](/technology/laser-dentistry). The laser trims the tissue and seals it at the same time, so there's usually very little bleeding and the gums tend to heal quickly. Many patients notice less discomfort than they expected.

Gum contouring is often part of a wider [smile designing](/services/smile-designing) plan, alongside whitening or veneers. It can also be done on its own, for example to fix one tooth whose gum sits lower than the rest.`,
        ar: `خط اللثة هو الإطار المحيط بأسنانك. فإذا كان منخفضاً أكثر من اللازم، أو غير متساوٍ، أو يغطي جزءاً كبيراً من بعض الأسنان، فقد تبدو ابتسامتك لثوية أو غير متوازنة حتى لو كانت أسنانك سليمة ومستقيمة.

يزيل تشكيل اللثة، ويُسمى أيضاً إعادة تشكيل اللثة، كمية صغيرة من نسيج اللثة بلطف أو يعيد تشكيلها لرسم خط أكثر تساوياً وتوازناً. فتبدو الأسنان أطول وأكثر تناسقاً، وقد تبدو الابتسامة أكثر تماثلاً.

في زيتون يجري أطباؤنا ذلك عادةً بـ[ليزر الأسنان](/technology/laser-dentistry). يقص الليزر النسيج ويغلقه في الوقت نفسه، فيكون النزيف قليلاً جداً عادةً، وتميل اللثة إلى الشفاء بسرعة. ويلاحظ كثير من المرضى انزعاجاً أقل مما توقعوا.

غالباً ما يكون تشكيل اللثة جزءاً من خطة أوسع لـ[تصميم الابتسامة](/services/smile-designing)، إلى جانب التبييض أو القشور. ويمكن إجراؤه وحده أيضاً، مثلاً لإصلاح سن واحدة تكون لثتها أدنى من البقية.`,
      },
    },
    {
      heading: {
        en: "What it can fix",
        ar: "ما الذي يعالجه",
      },
      body: {
        en: `Gum contouring can help with:

- **A gummy smile:** a lot of gum showing above the upper teeth when you smile
- **An uneven gum line:** gums sitting at different heights across your front teeth
- **Short-looking teeth:** where the teeth are normal length but covered by extra gum
- **Overgrown gums:** sometimes caused by certain medicines or after orthodontic treatment
- **Preparing for veneers or crowns:** to create an even line before new teeth are made
- **Exposing more tooth:** so a filling or crown can be placed properly

Signs it might help you:

- You feel your smile shows too much gum
- One or two teeth look shorter than the others
- Your gum line looks wavy or uneven in photos
- After braces, your gums look puffy or uneven around the front teeth

It's worth knowing that a gummy smile can have different causes. Sometimes it's extra gum, which contouring can fix. Other times it's a very active upper lip, or the way the upper jaw has grown, which need different approaches. We'll explain what's causing yours before suggesting treatment.`,
        ar: `يمكن أن يساعد تشكيل اللثة في:

- **الابتسامة اللثوية:** ظهور مساحة كبيرة من اللثة فوق الأسنان العلوية عند الابتسام
- **خط اللثة غير المتساوي:** لثة على ارتفاعات مختلفة فوق الأسنان الأمامية
- **الأسنان التي تبدو قصيرة:** عندما يكون طول الأسنان طبيعياً لكن تغطيها لثة زائدة
- **تضخم اللثة:** الذي تسببه أحياناً بعض الأدوية، أو يظهر بعد علاج التقويم
- **التحضير للقشور أو التيجان:** لرسم خط متساوٍ قبل صنع الأسنان الجديدة
- **كشف جزء أكبر من السن:** حتى يمكن وضع حشوة أو تاج بشكل صحيح

علامات تدل على أنه قد يفيدك:

- تشعر بأن ابتسامتك تُظهر مساحة كبيرة من اللثة
- تبدو سن أو سنان أقصر من البقية
- يبدو خط لثتك متموجاً أو غير متساوٍ في الصور
- بعد التقويم، تبدو لثتك منتفخة أو غير متساوية حول الأسنان الأمامية

من المفيد أن تعرف أن للابتسامة اللثوية أسباباً مختلفة. فأحياناً يكون السبب لثة زائدة، وهذا ما يعالجه التشكيل. وأحياناً أخرى يكون السبب حركة زائدة في الشفة العليا، أو طريقة نمو الفك العلوي، وهذه تحتاج إلى طرق مختلفة. وسنشرح لك سبب حالتك قبل أن نقترح العلاج.`,
      },
    },
    {
      heading: {
        en: "Who it's for",
        ar: "لمن يناسب",
      },
      body: {
        en: `Gum contouring suits adults with healthy gums who want a more even, balanced smile.

**Age:** we recommend waiting until the late teens or older, when the teeth and gums have fully settled. In younger teens, the gums are still moving as teeth come through, and a gummy look often improves on its own.

**Healthy gums first:** if your gums are red, swollen or bleeding, that's usually inflammation, not extra tissue. Treating it with a [scale and polish](/services/teeth-scaling-polishing) or [gum disease treatment](/services/gum-disease-treatment) often changes the gum line by itself. We contour only once the gums are healthy.

**After braces:** gums can look swollen or uneven after orthodontic treatment. We usually wait a few months for them to settle before deciding whether contouring is needed.

**Medicine-related gum growth:** some medicines cause the gums to overgrow. Contouring can help, but the gums may grow back, so we'll talk about this with you.

Gum contouring may not suit you if:

- Your gummy smile comes mainly from how your jaw has grown
- You have thin gums or very little gum above the bone
- You have active gum disease

We'll check how much gum and bone you have before recommending anything.`,
        ar: `يناسب تشكيل اللثة البالغين أصحاب اللثة السليمة الذين يريدون ابتسامة أكثر تساوياً وتوازناً.

**العمر:** ننصح بالانتظار حتى أواخر سن المراهقة أو بعدها، عندما تستقر الأسنان واللثة تماماً. فلدى المراهقين الأصغر سناً ما زالت اللثة تتحرك مع ظهور الأسنان، وغالباً ما يتحسن المظهر اللثوي من تلقاء نفسه.

**لثة سليمة أولاً:** إذا كانت لثتك حمراء أو منتفخة أو تنزف، فهذا التهاب في الغالب وليس نسيجاً زائداً. وغالباً ما يغير علاجه بـ[تنظيف الجير والتلميع](/services/teeth-scaling-polishing) أو [علاج أمراض اللثة](/services/gum-disease-treatment) خط اللثة وحده. ولا نجري التشكيل إلا بعد أن تصبح اللثة سليمة.

**بعد التقويم:** قد تبدو اللثة منتفخة أو غير متساوية بعد علاج التقويم. ونحن ننتظر عادةً بضعة أشهر حتى تستقر قبل أن نقرر ما إذا كان التشكيل ضرورياً.

**تضخم اللثة المرتبط بالأدوية:** تسبب بعض الأدوية نمواً زائداً في اللثة. قد يساعد التشكيل، لكن اللثة قد تنمو مجدداً، وسنتحدث معك عن ذلك.

قد لا يناسبك تشكيل اللثة إذا:

- كانت ابتسامتك اللثوية ناتجة أساساً عن طريقة نمو فكك
- كانت لثتك رقيقة أو كان فوق العظم القليل جداً من اللثة
- كانت لديك أمراض لثة نشطة

سنتحقق من كمية اللثة والعظم لديك قبل أن نوصي بأي شيء.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `**Laser gum contouring:** the most common approach for removing a small amount of excess gum. The laser trims and seals the tissue, so there's usually little bleeding, no stitches and a quicker recovery.

**Traditional gum reshaping:** using fine surgical instruments. Sometimes used alongside the laser, depending on the area.

**Crown lengthening:** when the gum line can't move higher without also reshaping a little bone underneath. This is a slightly bigger procedure that may need stitches and a longer healing time. It's sometimes needed before crowns or veneers, or for a more significant gummy smile.

**Combined with other treatment:** gum contouring is often planned together with [porcelain veneers](/services/porcelain-veneers), [teeth whitening](/services/teeth-whitening) or [tooth bonding](/services/tooth-bonding) for a balanced result.

**Other options for a gummy smile:** if your gummy smile is mainly due to lip movement or jaw growth, contouring alone may not be enough. We'll explain the other approaches and, where needed, refer you to a specialist.

We'll use [digital smile design](/technology/digital-smile-design) where it helps, so you can see the planned gum line before anything is changed.`,
        ar: `**تشكيل اللثة بالليزر:** الطريقة الأكثر شيوعاً لإزالة كمية صغيرة من اللثة الزائدة. يقص الليزر النسيج ويغلقه، فيكون النزيف قليلاً عادةً، دون غرز، مع تعافٍ أسرع.

**إعادة تشكيل اللثة التقليدية:** باستخدام أدوات جراحية دقيقة، وتُستخدم أحياناً إلى جانب الليزر حسب المنطقة.

**إطالة التاج:** عندما لا يمكن رفع خط اللثة دون إعادة تشكيل قليل من العظم تحته أيضاً. هذا إجراء أكبر قليلاً قد يحتاج إلى غرز وفترة شفاء أطول، وتكون الحاجة إليه أحياناً قبل التيجان أو القشور، أو للابتسامة اللثوية الأكثر وضوحاً.

**مع علاجات أخرى:** غالباً ما يُخطط لتشكيل اللثة مع [قشور البورسلين](/services/porcelain-veneers) أو [تبييض الأسنان](/services/teeth-whitening) أو [الترميم التجميلي](/services/tooth-bonding) للحصول على نتيجة متوازنة.

**خيارات أخرى للابتسامة اللثوية:** إذا كانت ابتسامتك اللثوية ناتجة أساساً عن حركة الشفة أو نمو الفك، فقد لا يكفي التشكيل وحده. وسنشرح لك الطرق الأخرى، ونحيلك إلى أخصائي عند الحاجة.

سنستخدم [تصميم الابتسامة الرقمي](/technology/digital-smile-design) حيث يفيد، حتى ترى خط اللثة المخطط له قبل تغيير أي شيء.`,
      },
    },
    {
      heading: {
        en: "How it works at Zaytoon",
        ar: "الخطوات في زيتون",
      },
      body: {
        en: `Here's what to expect:

- **Consultation:** we look at your smile, measure how much gum shows and check the health of your gums. We may take X-rays to see where the bone sits under the gum.
- **Planning:** we take photos and, where useful, design the new gum line digitally so you can see the planned result. We'll mark the line on your gums before starting.
- **Numbing:** the area is numbed with local anaesthetic, so you shouldn't feel pain.
- **Reshaping:** using the laser, the excess gum is gently trimmed to the planned line. For a few teeth this can take around 30 minutes, and longer for a full smile.
- **Finishing:** we check the symmetry and smooth the edges. With the laser, stitches usually aren't needed.
- **Review:** a follow-up visit after a week or two to check healing.

Most laser contouring heals within 1 to 2 weeks. The gum line keeps settling for a few weeks after that. If crown lengthening is needed, healing takes longer, and we'll usually wait a couple of months before placing any final veneers or crowns.`,
        ar: `هذا ما يمكنك توقعه:

- **الاستشارة:** ننظر إلى ابتسامتك، ونقيس مقدار ما يظهر من اللثة، ونتحقق من صحتها. وقد نلتقط صور أشعة لنرى موضع العظم تحت اللثة.
- **التخطيط:** نلتقط صوراً، ونصمم خط اللثة الجديد رقمياً حيث يفيد، حتى ترى النتيجة المخطط لها. وسنرسم الخط على لثتك قبل البدء.
- **التخدير:** تُخدّر المنطقة بالتخدير الموضعي، فلا يُفترض أن تشعر بألم.
- **إعادة التشكيل:** باستخدام الليزر، تُقص اللثة الزائدة بلطف حتى الخط المخطط له. وقد يستغرق ذلك نحو ٣٠ دقيقة لبضع أسنان، ووقتاً أطول للابتسامة كاملة.
- **اللمسات النهائية:** نتحقق من التماثل وننعم الحواف. ومع الليزر لا تكون الغرز ضرورية عادةً.
- **المراجعة:** زيارة متابعة بعد أسبوع أو أسبوعين للتحقق من الشفاء.

يلتئم معظم تشكيل اللثة بالليزر خلال أسبوع إلى أسبوعين، ويستمر خط اللثة في الاستقرار لبضعة أسابيع بعد ذلك. وإذا احتجت إلى إطالة التاج، فيستغرق الشفاء وقتاً أطول، وننتظر عادةً شهرين تقريباً قبل تركيب أي قشور أو تيجان نهائية.`,
      },
    },
    {
      heading: {
        en: "Healing, and why patients choose Zaytoon",
        ar: "الشفاء، ولماذا يختارنا المرضى",
      },
      body: {
        en: `After the numbness wears off, your gums may feel tender for a few days. Regular pain relief usually helps. The treated gums may look white or slightly raw at first, which is a normal part of healing.

To help your gums heal well:

- Eat soft, cool food for the first few days, and avoid spicy, crunchy or very hot food
- Brush gently around the area with a soft brush
- Rinse with warm salty water if we recommend it
- Avoid smoking, which slows healing
- Don't pick at the area with your fingers or tongue

When gum contouring removes excess tissue that had grown over the teeth, the result usually lasts well, as long as you keep your gums healthy. If the gum overgrowth was caused by a medicine, some of it may come back over time.

Patients choose Zaytoon for gum contouring because we find the cause of a gummy smile before treating it, plan the new gum line with you, and use a laser for a gentler experience. If contouring isn't the right fix, we'll tell you.

Want a more balanced smile? Book a consultation and we'll show you what's possible.`,
        ar: `بعد زوال التخدير، قد تشعر بألم خفيف في لثتك لبضعة أيام، وتساعد المسكنات العادية عادةً. وقد تبدو اللثة المعالجة بيضاء أو متهيجة قليلاً في البداية، وهذا جزء طبيعي من الشفاء.

لمساعدة لثتك على الشفاء جيداً:

- تناول أطعمة طرية وباردة في الأيام الأولى، وتجنب الأطعمة الحارة أو المقرمشة أو الساخنة جداً
- نظّف المنطقة بلطف بفرشاة ناعمة
- تمضمض بماء دافئ مالح إذا أوصيناك بذلك
- تجنب التدخين، فهو يبطئ الشفاء
- لا تعبث بالمنطقة بأصابعك أو لسانك

عندما يزيل تشكيل اللثة نسيجاً زائداً نما فوق الأسنان، تدوم النتيجة عادةً جيداً ما دمت تحافظ على صحة لثتك. أما إذا كان تضخم اللثة ناتجاً عن دواء، فقد يعود جزء منه مع الوقت.

يختار المرضى زيتون لتشكيل اللثة لأننا نحدد سبب الابتسامة اللثوية قبل علاجها، ونخطط لخط اللثة الجديد معك، ونستخدم الليزر لتجربة ألطف. وإذا لم يكن التشكيل هو الحل المناسب، فسنخبرك بذلك.

تريد ابتسامة أكثر توازناً؟ احجز استشارتك وسنريك ما يمكن تحقيقه.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does gum contouring hurt?", ar: "هل تشكيل اللثة مؤلم؟" },
      answer: {
        en: "The area is numbed, so you shouldn't feel pain during the procedure. Afterwards, your gums may be tender for a few days, which regular pain relief usually handles.",
        ar: "تكون المنطقة مخدرة، فلا يُفترض أن تشعر بألم أثناء الإجراء. وبعد ذلك قد تشعر بألم خفيف في لثتك لبضعة أيام، وتكفي المسكنات العادية للتعامل معه عادةً.",
      },
    },
    {
      question: { en: "Will my gums grow back?", ar: "هل ستنمو لثتي مرة أخرى؟" },
      answer: {
        en: "When excess gum is removed and you keep your gums healthy, the result usually lasts. Gum growth caused by some medicines can come back, and we'll discuss that with you.",
        ar: "عندما تُزال اللثة الزائدة وتحافظ على صحة لثتك، تدوم النتيجة عادةً. أما نمو اللثة الناتج عن بعض الأدوية فقد يعود، وسنناقش ذلك معك.",
      },
    },
    {
      question: { en: "How long does healing take?", ar: "كم يستغرق الشفاء؟" },
      answer: {
        en: "With laser contouring, most people heal within 1 to 2 weeks. If bone also needs reshaping, healing takes longer.",
        ar: "مع التشكيل بالليزر، يتعافى معظم الناس خلال أسبوع إلى أسبوعين. وإذا احتاج العظم أيضاً إلى إعادة تشكيل، فيستغرق الشفاء وقتاً أطول.",
      },
    },
    {
      question: { en: "Can it fix any gummy smile?", ar: "هل يمكنه علاج أي ابتسامة لثوية؟" },
      answer: {
        en: "No. It works when the cause is extra gum. If your gummy smile is due to lip movement or jaw growth, other approaches may be needed, and we'll explain them.",
        ar: "لا. ينجح عندما يكون السبب لثة زائدة. أما إذا كانت ابتسامتك اللثوية ناتجة عن حركة الشفة أو نمو الفك، فقد تحتاج إلى طرق أخرى، وسنشرحها لك.",
      },
    },
    {
      question: { en: "How much does gum contouring cost?", ar: "كم تكلفة تشكيل اللثة؟" },
      answer: {
        en: "It depends on how many teeth are involved and whether bone reshaping is needed. We'll give you a price at your consultation.",
        ar: "تعتمد التكلفة على عدد الأسنان، وما إذا كانت هناك حاجة إلى إعادة تشكيل العظم. سنعطيك السعر في الاستشارة.",
      },
    },
  ],
};
