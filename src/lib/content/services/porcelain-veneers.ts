import type { LongFormContent } from "./types";

/**
 * Long-form content for the Porcelain Veneers service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const porcelainVeneersContent: LongFormContent = {
  summary: {
    en: "Porcelain veneers are thin ceramic shells bonded to the front of your teeth to change their colour, shape or length. They're designed around your face and tried in as a mock-up before anything is fitted. Most cases need two to three visits over 2 to 3 weeks.",
    ar: "قشور البورسلين طبقات خزفية رقيقة تُلصق على واجهة الأسنان لتغيير لونها أو شكلها أو طولها. تُصمم بما يتناسب مع ملامح وجهك، وتجربها كنموذج مؤقت قبل تركيب أي شيء. تحتاج معظم الحالات إلى زيارتين أو ثلاث خلال أسبوعين إلى ٣ أسابيع.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "2 to 3 weeks", ar: "من أسبوعين إلى ٣ أسابيع" },
    },
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 2 to 3", ar: "عادةً من ٢ إلى ٣" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: {
        en: "Stains, chips, gaps, worn or uneven teeth",
        ar: "التصبغات والكسور والفراغات والأسنان المتآكلة أو غير المتساوية",
      },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, if needed", ar: "موضعي عند الحاجة" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What porcelain veneers are",
        ar: "ما هي قشور البورسلين",
      },
      body: {
        en: `A veneer is a thin layer of porcelain, about the thickness of a contact lens, bonded to the front surface of a tooth. It covers what you don't like about that tooth, whether that's the colour, a chip, a gap or an uneven edge, and gives it a new face.

Porcelain is popular for good reason. It reflects light in a similar way to natural enamel, so well-made veneers look like real teeth. It's also very resistant to staining, which matters if you drink tea or coffee every day.

To make room for a veneer, a small amount of enamel is usually polished off the front of the tooth. How much depends on your case, and with some designs it's very little. Because enamel doesn't grow back, veneers are a long-term decision, and we'll make sure you understand that before you go ahead.

Veneers are often one part of a wider [smile designing](/services/smile-designing) plan, but they can also be used on just one or two teeth.`,
        ar: `القشرة طبقة رقيقة من البورسلين، بسماكة العدسة اللاصقة تقريباً، تُلصق على السطح الأمامي للسن. تغطي ما لا يعجبك في تلك السن، سواء كان اللون أو كسراً أو فراغاً أو حافة غير متساوية، وتمنحها واجهة جديدة.

للبورسلين شعبية لسبب وجيه، فهو يعكس الضوء بطريقة قريبة من مينا الأسنان الطبيعية، لذا تبدو القشور المصنوعة جيداً كأنها أسنان حقيقية. كما أنه يقاوم التصبغ بدرجة عالية، وهذا مهم إذا كنت تشرب الشاي أو القهوة يومياً.

لإفساح مكان للقشرة، تُزال عادةً كمية صغيرة من المينا من واجهة السن. تعتمد الكمية على حالتك، وتكون قليلة جداً في بعض التصاميم. وبما أن المينا لا تنمو من جديد، فالقشور قرار طويل الأمد، وسنتأكد من أنك تفهم ذلك قبل أن تمضي فيه.

غالباً ما تكون القشور جزءاً من خطة أوسع لـ[تصميم الابتسامة](/services/smile-designing)، لكن يمكن استخدامها أيضاً على سن أو سنين فقط.`,
      },
    },
    {
      heading: {
        en: "Problems veneers can fix",
        ar: "المشكلات التي تعالجها القشور",
      },
      body: {
        en: `Veneers change the visible front of a tooth, so they work best for problems you can see. These are the most common reasons people choose them:

- **Stains that whitening can't shift:** deep discolouration from medicine, old fillings, or a tooth that has darkened after an injury
- **Chips and small cracks:** on the edges of the front teeth
- **Worn or short teeth:** from grinding or years of normal wear
- **Gaps:** small spaces between teeth
- **Uneven shapes and sizes:** teeth that are pointed, narrow or don't match each other
- **Mildly crooked teeth:** where you'd prefer not to have orthodontic treatment

You might want to look into veneers if:

- You've tried [teeth whitening](/services/teeth-whitening) and the colour still bothers you
- One tooth looks different from the rest
- Your front teeth look short when you smile
- You'd like to change several things about your smile at once

Veneers aren't the answer for every case. Teeth that are badly crooked are often better straightened first with [clear aligners](/services/clear-aligners), and teeth with large fillings may need crowns instead.`,
        ar: `تغير القشور الواجهة الظاهرة للسن، لذا تنجح أكثر مع المشكلات التي تُرى. هذه أكثر الأسباب التي تدفع الناس لاختيارها:

- **تصبغات لا يزيلها التبييض:** تغير عميق في اللون بسبب أدوية أو حشوات قديمة، أو سن أصبحت داكنة بعد إصابة
- **الكسور والتشققات الصغيرة:** على حواف الأسنان الأمامية
- **الأسنان المتآكلة أو القصيرة:** بسبب صرير الأسنان أو سنوات من الاستخدام الطبيعي
- **الفراغات:** مسافات صغيرة بين الأسنان
- **الأشكال والأحجام غير المتساوية:** أسنان مدببة أو ضيقة أو غير متناسقة مع بعضها
- **الاعوجاج البسيط:** عندما تفضل عدم الخضوع لعلاج تقويمي

قد تفكر في القشور إذا:

- جربت [تبييض الأسنان](/services/teeth-whitening) وما زال اللون يزعجك
- كانت سن واحدة تبدو مختلفة عن البقية
- كانت أسنانك الأمامية تبدو قصيرة عند الابتسام
- أردت تغيير عدة أمور في ابتسامتك دفعة واحدة

القشور ليست الحل لكل حالة. الأسنان شديدة الاعوجاج يُفضل غالباً تعديلها أولاً بـ[التقويم الشفاف](/services/clear-aligners)، والأسنان ذات الحشوات الكبيرة قد تحتاج إلى تيجان بدلاً من القشور.`,
      },
    },
    {
      heading: {
        en: "Who veneers are for",
        ar: "لمن تناسب القشور",
      },
      body: {
        en: `Veneers suit adults with healthy teeth and gums who want a lasting change to how their front teeth look.

**Age:** we generally recommend waiting until your late teens or older, once the teeth and gums have settled. For younger patients, we usually suggest gentler options like whitening or bonding first.

**Healthy foundation:** decay and gum disease need treating before veneers go on. Veneers bonded onto unhealthy teeth or inflamed gums won't last as long or look as good.

**Your bite and habits:** if you grind or clench your teeth, veneers can chip. That doesn't always rule them out, but you'll likely need a [night guard](/services/night-guards) to protect them. Biting nails or chewing pens is worth breaking too.

Veneers are a good fit if you:

- Want to change colour and shape at the same time
- Have stains that don't respond to whitening
- Are comfortable with a permanent change to your teeth
- Are willing to look after them with good cleaning and check-ups

If you're not sure you're ready for something permanent, [tooth bonding](/services/tooth-bonding) can be a reversible way to try a new shape first.`,
        ar: `تناسب القشور البالغين أصحاب الأسنان واللثة السليمة الذين يريدون تغييراً دائماً في شكل أسنانهم الأمامية.

**العمر:** ننصح عادةً بالانتظار حتى أواخر سن المراهقة أو بعدها، عندما تستقر الأسنان واللثة. أما للمرضى الأصغر سناً فنقترح عادةً خيارات ألطف أولاً مثل التبييض أو الترميم التجميلي.

**أساس سليم:** يجب علاج التسوس وأمراض اللثة قبل تركيب القشور. القشور الملصقة على أسنان غير سليمة أو لثة ملتهبة لن تدوم طويلاً ولن تبدو بالجمال نفسه.

**عضتك وعاداتك:** إذا كنت تصر على أسنانك أو تضغط عليها، فقد تتكسر القشور. هذا لا يمنعها دائماً، لكنك ستحتاج غالباً إلى [واقي أسنان ليلي](/services/night-guards) لحمايتها. ومن المفيد أيضاً التخلص من عادة قضم الأظافر أو الأقلام.

القشور مناسبة لك إذا كنت:

- تريد تغيير اللون والشكل في الوقت نفسه
- لديك تصبغات لا تستجيب للتبييض
- لا تمانع إجراء تغيير دائم في أسنانك
- مستعداً للعناية بها بالتنظيف الجيد والمراجعات الدورية

إذا لم تكن متأكداً من استعدادك لتغيير دائم، فقد يكون [الترميم التجميلي](/services/tooth-bonding) طريقة قابلة للتراجع لتجربة شكل جديد أولاً.`,
      },
    },
    {
      heading: {
        en: "Veneer options",
        ar: "خيارات القشور",
      },
      body: {
        en: `There are a few ways to approach veneers, and the right one depends on your teeth and your goals.

**Conventional porcelain veneers:** the most common type. A thin layer of enamel is polished off, then the veneer is made to fit. This gives the most control over colour and shape.

**Minimal-preparation veneers:** for some cases, like adding length or closing small gaps, veneers can be made very thin so little or no enamel needs removing. Not every case suits this, and we'll tell you if yours does.

**How many teeth:** some people need one or two veneers to match a single tooth to the rest. Others choose six to ten across the smile, depending on how wide their smile is and how many teeth show.

**Composite veneers:** made from tooth-coloured resin and built up directly on the tooth in one visit. They cost less and are easier to repair or reverse, but they stain more and don't last as long as porcelain. We cover these under [tooth bonding](/services/tooth-bonding).

We'll show you the options that suit your teeth during the design stage, along with the cost and expected lifespan of each.`,
        ar: `هناك عدة طرق للتعامل مع القشور، ويعتمد الأنسب منها على أسنانك وأهدافك.

**قشور البورسلين التقليدية:** النوع الأكثر شيوعاً. تُزال طبقة رقيقة من المينا، ثم تُصنع القشرة لتلائم السن. يمنح هذا أكبر قدر من التحكم في اللون والشكل.

**القشور قليلة التحضير:** في بعض الحالات، مثل إطالة الأسنان أو إغلاق فراغات صغيرة، يمكن صنع القشور رقيقة جداً بحيث لا نحتاج إلى إزالة إلا القليل من المينا أو لا شيء. لا تناسب هذه الطريقة كل الحالات، وسنخبرك إن كانت تناسب حالتك.

**عدد الأسنان:** يحتاج بعض الناس إلى قشرة أو اثنتين فقط لمطابقة سن واحدة مع بقية الأسنان، بينما يختار آخرون من ست إلى عشر قشور على امتداد الابتسامة، حسب عرض الابتسامة وعدد الأسنان الظاهرة.

**قشور الكومبوزيت:** تُصنع من مادة راتنجية بلون الأسنان وتُبنى مباشرة على السن في زيارة واحدة. تكلفتها أقل وإصلاحها أو إزالتها أسهل، لكنها تتصبغ أكثر ولا تدوم بقدر البورسلين. نتناولها ضمن [الترميم التجميلي](/services/tooth-bonding).

سنعرض عليك الخيارات المناسبة لأسنانك في مرحلة التصميم، مع تكلفة كل منها وعمرها المتوقع.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's what to expect, step by step:

- **Consultation:** we check your teeth, gums and bite, and talk through what you'd like to change.
- **Design:** we take photos, a short video and a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), then design your new teeth with [digital smile design](/technology/digital-smile-design).
- **Trial smile:** a temporary mock-up goes over your teeth so you can see the shape and length in the mirror. We adjust until you're happy.
- **Preparation:** the teeth are gently prepared, usually under local anaesthetic, and scanned again. You leave with temporary veneers so you're never without a smile.
- **Fitting:** your porcelain veneers are checked for fit and shade, then bonded in place. We check your bite carefully and polish the edges.
- **Review:** a short follow-up visit to make sure everything feels right.

Most veneer treatments take two to three visits over 2 to 3 weeks. If whitening, gum shaping or aligners come first, the timeline is longer, and we'll lay it out in your plan.`,
        ar: `هذا ما يمكنك توقعه خطوة بخطوة:

- **الاستشارة:** نفحص أسنانك ولثتك وعضتك، ونتحدث عما تريد تغييره.
- **التصميم:** نلتقط صوراً وفيديو قصيراً ونأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، ثم نصمم أسنانك الجديدة بنظام [تصميم الابتسامة الرقمي](/technology/digital-smile-design).
- **الابتسامة التجريبية:** نضع نموذجاً مؤقتاً فوق أسنانك لترى الشكل والطول في المرآة، ونعدّل حتى تكون راضياً.
- **التحضير:** تُحضّر الأسنان بلطف، عادةً تحت التخدير الموضعي، ثم نمسحها مجدداً. وتغادر بقشور مؤقتة حتى لا تبقى دون ابتسامة.
- **التركيب:** نتحقق من ملاءمة قشور البورسلين ولونها، ثم نلصقها في مكانها. نفحص عضتك بعناية ونلمّع الحواف.
- **المراجعة:** زيارة متابعة قصيرة للتأكد من أن كل شيء مريح.

تستغرق معظم علاجات القشور زيارتين أو ثلاثاً خلال أسبوعين إلى ٣ أسابيع. وإذا سبقها تبييض أو تشكيل للثة أو تقويم شفاف فستطول المدة، وسنوضحها في خطتك.`,
      },
    },
    {
      heading: {
        en: "Caring for veneers, and why Zaytoon",
        ar: "العناية بالقشور، ولماذا زيتون",
      },
      body: {
        en: `Your teeth may feel a little sensitive to hot and cold for a few days after fitting. That usually settles on its own. Your bite might also feel slightly different at first. If anything feels high or catches, call us and we'll adjust it.

Looking after veneers is mostly about looking after the teeth underneath:

- Brush twice a day with a soft brush and non-abrasive toothpaste
- Clean between your teeth every day, since the tooth under a veneer can still decay at the edges
- Don't bite ice, nails, pens or anything hard with your front teeth
- Wear your night guard if we've given you one
- Keep your regular check-ups and cleanings

Porcelain doesn't whiten, so if you'd like your other teeth lighter, do it before your veneers are made. Well cared-for veneers usually last many years, and a chipped veneer can often be repaired or replaced on its own.

Patients choose Zaytoon for veneers because they see and approve the design in their own mouth first. Our dentists keep tooth preparation as light as your case allows, and you'll get honest advice if a gentler option would do the job.

Thinking about veneers? Book a consultation and we'll start with a design you can try.`,
        ar: `قد تشعر بحساسية خفيفة تجاه الساخن والبارد لبضعة أيام بعد التركيب، وتزول عادةً من تلقاء نفسها. وقد تشعر أيضاً بأن عضتك مختلفة قليلاً في البداية. إذا شعرت بأن شيئاً مرتفع أو يعلق، فاتصل بنا وسنعدّله.

العناية بالقشور تعني في الأساس العناية بالأسنان تحتها:

- نظّف أسنانك مرتين يومياً بفرشاة ناعمة ومعجون غير خشن
- نظّف ما بين أسنانك يومياً، فالسن تحت القشرة قد تتسوس عند الحواف
- لا تقضم الثلج أو الأظافر أو الأقلام أو أي شيء صلب بأسنانك الأمامية
- ارتدِ واقي الأسنان الليلي إذا أعطيناك إياه
- التزم بالفحوصات والتنظيف الدوري

البورسلين لا يتأثر بالتبييض، فإذا أردت أن تكون أسنانك الأخرى أفتح لوناً فافعل ذلك قبل صنع القشور. تدوم القشور التي يُعتنى بها جيداً سنوات طويلة عادةً، ويمكن غالباً إصلاح القشرة المكسورة أو استبدالها وحدها.

يختار المرضى زيتون للقشور لأنهم يرون التصميم ويوافقون عليه في فمهم أولاً. يحرص أطباؤنا على أن يكون تحضير الأسنان بأقل قدر تسمح به حالتك، وستحصل على نصيحة صادقة إذا كان هناك خيار ألطف يحقق المطلوب.

تفكر في القشور؟ احجز استشارتك وسنبدأ بتصميم يمكنك تجربته.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Do veneers damage your teeth?", ar: "هل تضر القشور بالأسنان؟" },
      answer: {
        en: "A thin layer of enamel is usually removed, and that can't be undone. Done carefully on healthy teeth, veneers protect the front surface. We keep preparation as light as your case allows.",
        ar: "تُزال عادةً طبقة رقيقة من المينا، ولا يمكن التراجع عن ذلك. عند تركيبها بعناية على أسنان سليمة، تحمي القشور السطح الأمامي للسن. ونحرص على أن يكون التحضير بأقل قدر تسمح به حالتك.",
      },
    },
    {
      question: { en: "Will veneers look natural?", ar: "هل ستبدو القشور طبيعية؟" },
      answer: {
        en: "They should. We design the shape and shade around your face and let you try a mock-up first, so you can ask for changes before anything is made.",
        ar: "يُفترض ذلك. نصمم الشكل واللون بما يتناسب مع وجهك، ونتيح لك تجربة نموذج مؤقت أولاً، حتى تطلب التعديلات قبل صنع أي شيء.",
      },
    },
    {
      question: { en: "How long do porcelain veneers last?", ar: "كم تدوم قشور البورسلين؟" },
      answer: {
        en: "With good care and regular check-ups, usually many years. How you treat them matters: grinding, biting hard objects and poor cleaning shorten their life.",
        ar: "مع العناية الجيدة والمراجعات الدورية، تدوم عادةً سنوات طويلة. طريقة تعاملك معها مهمة، فصرير الأسنان وقضم الأشياء الصلبة وضعف التنظيف تقصّر عمرها.",
      },
    },
    {
      question: { en: "Can I whiten veneers?", ar: "هل يمكن تبييض القشور؟" },
      answer: {
        en: "No, porcelain keeps the shade it was made in. If you want your other teeth lighter, whiten them before your veneers are made so we can match the new shade.",
        ar: "لا، يحتفظ البورسلين باللون الذي صُنع به. إذا أردت تفتيح أسنانك الأخرى، فبيّضها قبل صنع القشور حتى نطابق اللون الجديد.",
      },
    },
    {
      question: { en: "How much do porcelain veneers cost?", ar: "كم تكلفة قشور البورسلين؟" },
      answer: {
        en: "The price depends on how many veneers you need and the type of preparation. You'll get the full cost with your design before you commit.",
        ar: "يعتمد السعر على عدد القشور التي تحتاجها ونوع التحضير. ستحصل على التكلفة الكاملة مع التصميم قبل أن تلتزم.",
      },
    },
  ],
};
