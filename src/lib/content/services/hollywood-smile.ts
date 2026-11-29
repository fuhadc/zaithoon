import type { LongFormContent } from "./types";

/**
 * Long-form content for the Hollywood Smile service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const hollywoodSmileContent: LongFormContent = {
  summary: {
    en: "A Hollywood smile is a full smile makeover, usually with veneers or crowns across all the teeth that show when you smile. We design it around your face, let you try a mock-up first, and choose a shade that looks bright but believable. Most cases take 2 to 4 weeks once your teeth and gums are healthy.",
    ar: "ابتسامة هوليود تجديد كامل للابتسامة، يتم عادةً بالقشور أو التيجان على جميع الأسنان التي تظهر عند الابتسام. نصممها حول ملامح وجهك، ونتيح لك تجربة نموذج مؤقت أولاً، ونختار لوناً مشرقاً يبدو طبيعياً في الوقت نفسه. تستغرق معظم الحالات من أسبوعين إلى ٤ أسابيع بعد التأكد من سلامة الأسنان واللثة.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "2 to 4 weeks", ar: "من أسبوعين إلى ٤ أسابيع" },
    },
    {
      label: { en: "Teeth treated", ar: "عدد الأسنان" },
      value: { en: "Usually 8 to 10 per arch", ar: "عادةً من ٨ إلى ١٠ في كل فك" },
    },
    {
      label: { en: "Materials", ar: "المواد" },
      value: { en: "Porcelain veneers or crowns", ar: "قشور أو تيجان بورسلين" },
    },
    {
      label: { en: "Preview", ar: "المعاينة" },
      value: { en: "Digital design and trial smile", ar: "تصميم رقمي وابتسامة تجريبية" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a Hollywood smile is",
        ar: "ما هي ابتسامة هوليود",
      },
      body: {
        en: `"Hollywood smile" is the popular name for a full smile makeover. Instead of fixing one or two teeth, we redesign every tooth that shows when you smile, usually with [porcelain veneers](/services/porcelain-veneers), crowns, or a mix of both. The aim is a bright, even smile that suits your face.

The name comes from film stars, but the best results don't look like a celebrity's teeth pasted onto your face. They look like your smile on a really good day. That comes down to design: tooth shape, length and shade chosen to suit your lips, face and skin tone.

At Zaytoon, a Hollywood smile starts as a [smile designing](/services/smile-designing) plan. We use photos, video and a 3D scan to design the new teeth on screen with [digital smile design](/technology/digital-smile-design), then make a trial version you can wear before we commit to anything.

It's a big, long-term change to your teeth, so we'll take our time making sure it's the right one for you.`,
        ar: `"ابتسامة هوليود" هو الاسم الشائع لتجديد الابتسامة بالكامل. بدلاً من إصلاح سن أو اثنتين، نعيد تصميم كل سن تظهر عند الابتسام، عادةً بـ[قشور البورسلين](/services/porcelain-veneers) أو التيجان أو مزيج منهما. والهدف ابتسامة مشرقة ومتناسقة تناسب وجهك.

يأتي الاسم من نجوم السينما، لكن أفضل النتائج لا تبدو كأسنان أحد المشاهير وُضعت على وجهك، بل تبدو كابتسامتك في أفضل أيامها. ويعتمد ذلك على التصميم: شكل الأسنان وطولها ولونها، مختارة بما يناسب شفتيك ووجهك ولون بشرتك.

في زيتون تبدأ ابتسامة هوليود بخطة [تصميم الابتسامة](/services/smile-designing). نستخدم الصور والفيديو والمسح ثلاثي الأبعاد لتصميم الأسنان الجديدة على الشاشة بنظام [تصميم الابتسامة الرقمي](/technology/digital-smile-design)، ثم نصنع نسخة تجريبية ترتديها قبل أن نلتزم بأي شيء.

إنه تغيير كبير وطويل الأمد في أسنانك، لذا سنأخذ وقتنا للتأكد من أنه التغيير المناسب لك.`,
      },
    },
    {
      heading: {
        en: "What it can fix",
        ar: "ما الذي يعالجه",
      },
      body: {
        en: `A Hollywood smile is designed for people with several things they'd like to change at once:

- **Colour:** teeth that are stained or discoloured and don't respond well to whitening
- **Shape and size:** teeth that are small, worn, chipped or uneven in length
- **Gaps:** spaces between several teeth
- **Mismatched dental work:** old crowns, fillings or veneers in different shades
- **Mild crowding:** teeth that are slightly out of line, where orthodontics isn't wanted
- **A worn-down smile:** teeth that have become short from grinding over the years

Signs it might be worth exploring:

- You hide your teeth when you smile or laugh
- You've tried whitening and the colour still isn't right
- You have a lot of old dental work that no longer matches
- You'd like a noticeable change, not just a small touch-up

If only one or two things bother you, a full makeover may be more than you need. Whitening, a few veneers or [tooth bonding](/services/tooth-bonding) can sometimes get you most of the way there, and we'll tell you if that's the case.`,
        ar: `صُممت ابتسامة هوليود لمن يرغبون في تغيير عدة أمور في وقت واحد:

- **اللون:** أسنان مصطبغة أو متغيرة اللون لا تستجيب جيداً للتبييض
- **الشكل والحجم:** أسنان صغيرة أو متآكلة أو مكسورة أو غير متساوية في الطول
- **الفراغات:** مسافات بين عدة أسنان
- **ترميمات غير متناسقة:** تيجان أو حشوات أو قشور قديمة بألوان مختلفة
- **تزاحم بسيط:** أسنان خارج الصف قليلاً، عندما لا ترغب في التقويم
- **ابتسامة متآكلة:** أسنان أصبحت قصيرة بسبب الصرير على مر السنين

علامات تستحق الاستكشاف:

- تخفي أسنانك عندما تبتسم أو تضحك
- جربت التبييض وما زال اللون غير مناسب
- لديك ترميمات قديمة كثيرة لم تعد متناسقة
- تريد تغييراً ملحوظاً، وليس لمسة بسيطة فقط

إذا كان ما يزعجك أمراً أو أمرين فقط، فقد يكون التجديد الكامل أكثر مما تحتاج. أحياناً يحقق لك التبييض أو بضع قشور أو [الترميم التجميلي](/services/tooth-bonding) معظم ما تريد، وسنخبرك إن كان الأمر كذلك.`,
      },
    },
    {
      heading: {
        en: "Who it's for, and when to wait",
        ar: "لمن تناسب، ومتى يُفضّل الانتظار",
      },
      body: {
        en: `A Hollywood smile suits adults with healthy teeth and gums who want a lasting, visible change and understand that it's a permanent commitment.

**Age:** we recommend waiting until at least your early twenties, once your teeth, gums and bite have fully settled. Younger patients usually do better with whitening, bonding or orthodontics first.

**Healthy foundation:** decay, gum disease and infected nerves need treating before any veneers or crowns go on. Building a new smile on unhealthy teeth shortens its life.

**Your bite:** if your teeth are significantly crooked or your bite is off, straightening them first with [clear aligners](/services/clear-aligners) can mean far less tooth needs to be prepared, and a better result.

**Grinding:** people who grind or clench heavily can chip porcelain. You'll likely need a [night guard](/services/night-guards) to protect your new teeth.

**Big occasions:** many patients plan a Hollywood smile before a wedding. Talk to us a few months ahead if you can. It gives time for any treatment that needs to happen first, without rushing the design.

We'll be honest if we think a full makeover isn't the right fit, or if a gentler plan would give you a result you're happy with.`,
        ar: `تناسب ابتسامة هوليود البالغين أصحاب الأسنان واللثة السليمة الذين يريدون تغييراً واضحاً يدوم، ويدركون أنه التزام دائم.

**العمر:** ننصح بالانتظار حتى بداية العشرينيات على الأقل، بعد أن تستقر الأسنان واللثة والعضة تماماً. أما المرضى الأصغر سناً فيستفيدون عادةً أكثر من التبييض أو الترميم التجميلي أو التقويم أولاً.

**أساس سليم:** يجب علاج التسوس وأمراض اللثة والأعصاب المصابة قبل تركيب أي قشور أو تيجان. فبناء ابتسامة جديدة على أسنان غير سليمة يقصّر عمرها.

**عضتك:** إذا كانت أسنانك معوجة بشكل واضح أو كانت عضتك غير متوازنة، فإن تعديلها أولاً بـ[التقويم الشفاف](/services/clear-aligners) قد يعني الحاجة إلى تحضير أقل بكثير للأسنان، ونتيجة أفضل.

**صرير الأسنان:** من يصر على أسنانه أو يضغط عليها بشدة قد يتسبب في كسر البورسلين. وستحتاج غالباً إلى [واقي أسنان ليلي](/services/night-guards) لحماية أسنانك الجديدة.

**المناسبات الكبيرة:** يخطط كثير من المرضى لابتسامة هوليود قبل الزفاف. تحدث معنا قبل بضعة أشهر إن أمكن، فهذا يتيح وقتاً لأي علاج يجب أن يسبقها، دون استعجال التصميم.

سنكون صريحين إذا رأينا أن التجديد الكامل ليس مناسباً لك، أو أن خطة ألطف قد تمنحك نتيجة ترضيك.`,
      },
    },
    {
      heading: {
        en: "Your options",
        ar: "الخيارات المتاحة",
      },
      body: {
        en: `Every Hollywood smile is different, but most are built from these:

**Porcelain veneers:** thin ceramic shells bonded to the front of each tooth. The most common choice when the teeth underneath are reasonably healthy. They need the least tooth preparation of the permanent options.

**Crowns:** full caps used on teeth that are heavily filled, cracked or have had root canal treatment. A smile can mix veneers and crowns, matched to the same shade so they look like one set. See [dental crowns](/services/dental-crowns).

**Upper only, or both arches:** many people only treat the upper teeth, since those show most. Others include the lower front teeth so the two match.

**Shade choice:** this is where many makeovers go wrong. Very white, flat-looking teeth can look artificial in daylight. We'll show you a range of shades on your trial smile so you can pick one that's bright but still believable.

**Gum shaping:** if your gum line is uneven or shows a lot, [gum contouring](/services/gum-contouring) before the veneers can make the final result look more balanced.

**Whitening the lower teeth:** if you're treating only the upper teeth, whitening the lowers first helps them match.

We'll explain the options that suit your mouth and give you an itemised price for each.`,
        ar: `كل ابتسامة هوليود مختلفة، لكن معظمها يُبنى من العناصر التالية:

**قشور البورسلين:** طبقات خزفية رقيقة تُلصق على واجهة كل سن. الخيار الأكثر شيوعاً عندما تكون الأسنان تحتها سليمة بشكل معقول، وتحتاج إلى أقل قدر من تحضير الأسنان بين الخيارات الدائمة.

**التيجان:** أغطية كاملة تُستخدم على الأسنان الكثيرة الحشوات أو المشروخة أو التي عولج عصبها. يمكن أن تجمع الابتسامة بين القشور والتيجان بلون واحد حتى تبدو كمجموعة واحدة. اطلع على [تيجان الأسنان](/services/dental-crowns).

**الفك العلوي فقط أو الفكان معاً:** يكتفي كثيرون بعلاج الأسنان العلوية لأنها الأكثر ظهوراً، بينما يضيف آخرون الأسنان الأمامية السفلية حتى تتطابق مع العلوية.

**اختيار اللون:** هنا تفشل كثير من حالات التجميل. الأسنان شديدة البياض والمسطحة قد تبدو مصطنعة في ضوء النهار. سنعرض عليك مجموعة من الألوان على ابتسامتك التجريبية لتختار لوناً مشرقاً يبدو طبيعياً.

**تشكيل اللثة:** إذا كان خط لثتك غير متساوٍ أو يظهر بشكل كبير، فإن [تشكيل اللثة](/services/gum-contouring) قبل القشور قد يجعل النتيجة النهائية أكثر توازناً.

**تبييض الأسنان السفلية:** إذا كنت ستعالج الأسنان العلوية فقط، فإن تبييض السفلية أولاً يساعد على تطابقها.

سنشرح لك الخيارات المناسبة لفمك، ونعطيك سعراً مفصلاً لكل منها.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's the usual path:

- **Consultation:** we talk about what you'd like, check your teeth, gums and bite, and take X-rays.
- **Get healthy first:** any decay, gum problems or nerve issues are treated before the cosmetic work starts.
- **Design:** we take photos, video and a scan with our [intraoral 3D scanner](/technology/intraoral-3d-scanner), and design your new smile on screen.
- **Trial smile:** a temporary mock-up goes over your teeth. Wear it, smile, talk and take photos. We adjust the shape, length and shade until you're happy.
- **Preparation:** under local anaesthetic, the teeth are gently prepared and scanned again. You leave with temporary veneers or crowns based on your approved design.
- **Fitting:** your final porcelain is tried in, checked for fit, shade and bite, then bonded in place.
- **Review:** a follow-up visit to check your bite and how everything has settled.

Once your teeth and gums are healthy, most Hollywood smiles take 2 to 4 weeks from preparation to final fitting. Add time if aligners, gum treatment or root canals are needed first.`,
        ar: `هذا هو المسار المعتاد:

- **الاستشارة:** نتحدث عما تريده، ونفحص أسنانك ولثتك وعضتك، ونلتقط صور الأشعة.
- **الصحة أولاً:** نعالج أي تسوس أو مشكلات في اللثة أو الأعصاب قبل بدء العمل التجميلي.
- **التصميم:** نلتقط الصور والفيديو ونأخذ مسحاً بـ[الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، ثم نصمم ابتسامتك الجديدة على الشاشة.
- **الابتسامة التجريبية:** نضع نموذجاً مؤقتاً فوق أسنانك. ارتدِه وابتسم وتحدث والتقط الصور، ونعدّل الشكل والطول واللون حتى تكون راضياً.
- **التحضير:** تحت التخدير الموضعي تُحضّر الأسنان بلطف ثم تُمسح مجدداً. وتغادر بقشور أو تيجان مؤقتة مبنية على التصميم الذي وافقت عليه.
- **التركيب:** نجرب البورسلين النهائي، ونتحقق من الملاءمة واللون والعضة، ثم نلصقه في مكانه.
- **المراجعة:** زيارة متابعة للتحقق من عضتك واستقرار كل شيء.

بعد التأكد من سلامة الأسنان واللثة، تستغرق معظم حالات ابتسامة هوليود من أسبوعين إلى ٤ أسابيع من التحضير حتى التركيب النهائي. وتطول المدة إذا احتجت أولاً إلى تقويم شفاف أو علاج للثة أو علاج عصب.`,
      },
    },
    {
      heading: {
        en: "Living with your new smile, and why Zaytoon",
        ar: "الحياة مع ابتسامتك الجديدة، ولماذا زيتون",
      },
      body: {
        en: `Your new teeth may feel big or strange for a few days while your lips and tongue get used to them. Speech can feel slightly different at first too. This usually settles within a week or two. If your bite feels off, come back and we'll adjust it.

To keep your smile looking good for years:

- Brush twice a day with a soft brush and non-abrasive toothpaste
- Clean between your teeth daily, as the edges of veneers and crowns can still decay
- Wear your night guard every night if we've given you one
- Don't use your front teeth to open packets, bite nails or crack seeds
- Keep up your regular cleanings and check-ups

Porcelain holds its colour well, but it won't whiten, and it can chip. Small chips can often be polished or repaired, and a single damaged veneer can usually be replaced on its own.

Patients choose Zaytoon for this kind of makeover because nothing is permanent until they've seen and approved it in their own mouth. Our dentists aim for a smile that suits your face, and will tell you plainly if a gentler plan would get you there.

Thinking about a full smile makeover? Book a consultation and we'll start with a design you can try.`,
        ar: `قد تشعر بأن أسنانك الجديدة كبيرة أو غريبة لبضعة أيام حتى تعتاد عليها شفتاك ولسانك، وقد يختلف نطقك قليلاً في البداية أيضاً. يزول ذلك عادةً خلال أسبوع أو أسبوعين. وإذا شعرت بأن عضتك غير مريحة، فعد إلينا وسنعدّلها.

للحفاظ على جمال ابتسامتك لسنوات:

- نظّف أسنانك مرتين يومياً بفرشاة ناعمة ومعجون غير خشن
- نظّف ما بين أسنانك يومياً، فحواف القشور والتيجان قد تتسوس
- ارتدِ واقي الأسنان الليلي كل ليلة إذا أعطيناك إياه
- لا تستخدم أسنانك الأمامية لفتح العبوات أو قضم الأظافر أو كسر البذور
- التزم بالتنظيف والفحوصات الدورية

يحافظ البورسلين على لونه جيداً، لكنه لا يتأثر بالتبييض وقد يتكسر. يمكن غالباً تلميع الكسور الصغيرة أو إصلاحها، ويمكن عادةً استبدال القشرة التالفة وحدها.

يختار المرضى زيتون لهذا النوع من التجميل لأن لا شيء يصبح دائماً قبل أن يروه ويوافقوا عليه في فمهم. يسعى أطباؤنا إلى ابتسامة تناسب وجهك، وسيخبرونك بوضوح إن كانت خطة ألطف تحقق لك ما تريد.

تفكر في تجديد ابتسامتك بالكامل؟ احجز استشارتك وسنبدأ بتصميم يمكنك تجربته.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Will a Hollywood smile look fake?", ar: "هل ستبدو ابتسامة هوليود مصطنعة؟" },
      answer: {
        en: "It shouldn't. Fake-looking results usually come from teeth that are too white, too flat or too big for the face. You'll try your design in your own mouth first, and we'll adjust it until it looks like you.",
        ar: "لا يُفترض ذلك. النتائج المصطنعة تأتي عادةً من أسنان شديدة البياض أو مسطحة أو أكبر من اللازم بالنسبة للوجه. ستجرب تصميمك في فمك أولاً، وسنعدّله حتى يبدو مناسباً لك.",
      },
    },
    {
      question: { en: "Is it permanent?", ar: "هل هي دائمة؟" },
      answer: {
        en: "The change to your teeth is. Some enamel is usually removed, so you'll always need veneers or crowns on those teeth. The porcelain itself may need replacing after many years.",
        ar: "التغيير في أسنانك دائم. تُزال عادةً كمية من المينا، لذا ستحتاج دائماً إلى قشور أو تيجان على تلك الأسنان. وقد يحتاج البورسلين نفسه إلى تغيير بعد سنوات طويلة.",
      },
    },
    {
      question: { en: "Does it hurt?", ar: "هل العلاج مؤلم؟" },
      answer: {
        en: "Preparation is done under local anaesthetic. Afterwards your teeth may feel sensitive for a few days, and your gums a little tender. Most people manage with regular pain relief.",
        ar: "يتم التحضير تحت التخدير الموضعي. بعد ذلك قد تشعر بحساسية في أسنانك لبضعة أيام وألم خفيف في اللثة، ويكفي معظم الناس تناول مسكن عادي.",
      },
    },
    {
      question: { en: "How many teeth are included?", ar: "كم عدد الأسنان التي تشملها؟" },
      answer: {
        en: "Usually the teeth that show when you smile widely, often 8 to 10 on the upper arch. Some people include the lower front teeth too. It depends on your smile width.",
        ar: "عادةً الأسنان التي تظهر عند الابتسامة العريضة، وغالباً من ٨ إلى ١٠ أسنان في الفك العلوي. ويضيف بعض الناس الأسنان الأمامية السفلية أيضاً، حسب عرض ابتسامتك.",
      },
    },
    {
      question: { en: "How much does a Hollywood smile cost?", ar: "كم تكلفة ابتسامة هوليود؟" },
      answer: {
        en: "It depends on the number of teeth, whether they need veneers or crowns, and any treatment needed first. You'll get an itemised price with your design.",
        ar: "تعتمد التكلفة على عدد الأسنان، وما إذا كانت تحتاج إلى قشور أو تيجان، وأي علاج يلزم أولاً. ستحصل على سعر مفصّل مع التصميم.",
      },
    },
  ],
};
