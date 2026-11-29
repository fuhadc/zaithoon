import type { LongFormContent } from "./types";

/**
 * Long-form content for the Tooth Sensitivity Treatment service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const toothSensitivityTreatmentContent: LongFormContent = {
  summary: {
    en: "Tooth sensitivity is a short, sharp pain when your teeth meet cold, heat, sweet food or even air. It's common and usually treatable. We find the cause first, whether that's worn enamel, gum recession, a cracked tooth or decay, then treat it so you can eat and drink comfortably again.",
    ar: "حساسية الأسنان ألم قصير وحاد عندما تلامس أسنانك البرودة أو الحرارة أو الأطعمة الحلوة أو حتى الهواء. وهي شائعة وقابلة للعلاج عادةً. نبحث عن السبب أولاً، سواء كان تآكل المينا أو انحسار اللثة أو سناً مشروخة أو تسوساً، ثم نعالجه حتى تأكل وتشرب براحة من جديد.",
  },
  facts: [
    {
      label: { en: "First step", ar: "الخطوة الأولى" },
      value: { en: "Finding the cause", ar: "تحديد السبب" },
    },
    {
      label: { en: "Treatments", ar: "العلاجات" },
      value: {
        en: "Desensitising toothpaste, varnish, bonding",
        ar: "معجون للحساسية، طلاء، ترميم",
      },
    },
    {
      label: { en: "Visit length", ar: "مدة الزيارة" },
      value: { en: "About 30 minutes", ar: "نحو ٣٠ دقيقة" },
    },
    {
      label: { en: "Relief", ar: "التحسن" },
      value: { en: "Often within a few weeks", ar: "غالباً خلال بضعة أسابيع" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What tooth sensitivity is",
        ar: "ما هي حساسية الأسنان",
      },
      body: {
        en: `Under the hard enamel on your teeth, and under the gum on the roots, is a layer called dentine. Dentine is full of tiny channels that lead to the nerve inside the tooth. When enamel wears thin or gums pull back, those channels are exposed. Cold, heat, sweet or acidic food, and even a breath of cold air can then travel through them and trigger a sharp twinge.

That twinge is usually brief, lasting a few seconds, and it goes away once the trigger is gone. It can be mild and occasional, or bad enough to make you avoid certain foods.

Sensitivity is a symptom, and the cause can vary. It might be something simple, like brushing too hard. It might also be a cracked tooth, decay or a leaking filling, which need different treatment. That's why we check carefully before suggesting a fix.

At Zaytoon, our dentists find the cause first, then choose the gentlest treatment that will work. Many people get relief from simple changes and a desensitising toothpaste. Others need a small treatment in the clinic.`,
        ar: `تحت المينا الصلبة في أسنانك، وتحت اللثة على الجذور، توجد طبقة تُسمى العاج. ويحتوي العاج على قنوات دقيقة كثيرة تصل إلى العصب داخل السن. وعندما تتآكل المينا أو تنحسر اللثة، تنكشف هذه القنوات، فيصل من خلالها أثر البرودة أو الحرارة أو الأطعمة الحلوة أو الحمضية، وحتى نسمة الهواء البارد، ويسبب وخزة حادة.

تكون هذه الوخزة قصيرة عادةً، تستمر بضع ثوانٍ، وتزول بزوال المؤثر. وقد تكون خفيفة وعرضية، أو شديدة لدرجة تجعلك تتجنب بعض الأطعمة.

الحساسية عَرَض قد تختلف أسبابه. فقد يكون السبب بسيطاً مثل تنظيف الأسنان بقوة، وقد يكون سناً مشروخة أو تسوساً أو حشوة متسربة، وهذه تحتاج إلى علاجات مختلفة. ولهذا نفحص بعناية قبل أن نقترح الحل.

في زيتون يحدد أطباؤنا السبب أولاً، ثم يختارون ألطف علاج سينجح. فكثير من الناس يتحسنون بتغييرات بسيطة ومعجون للأسنان الحساسة، بينما يحتاج آخرون إلى علاج صغير في العيادة.`,
      },
    },
    {
      heading: {
        en: "Common causes, and when to get checked",
        ar: "الأسباب الشائعة، ومتى يجب الفحص",
      },
      body: {
        en: `Common causes of sensitivity include:

- **Brushing too hard:** or using a hard brush, which wears enamel and pushes gums back
- **Gum recession:** exposing the roots, which have no enamel to protect them
- **Acid wear:** from fizzy drinks, citrus, sports drinks, vinegar or reflux
- **Grinding:** which wears down enamel over time
- **Decay or a leaking filling:** letting triggers reach the nerve
- **A cracked tooth:** often causes pain when biting or with cold
- **After treatment:** such as whitening, fillings, crowns or a deep clean, which usually settles in a few days or weeks
- **Gum disease:** which can cause recession and exposed roots

When to see us:

- Sensitivity that lasts more than a couple of weeks
- One tooth that's much more sensitive than the rest
- Pain that lingers for a long time after the trigger is gone
- Throbbing pain, or pain that wakes you at night
- Pain when biting down
- Visible holes, chips or dark spots

Lingering or throbbing pain can mean the nerve is involved, which may need [root canal treatment](/services/root-canal-treatment). It's worth getting checked sooner rather than later.`,
        ar: `من الأسباب الشائعة للحساسية:

- **تنظيف الأسنان بقوة:** أو استخدام فرشاة خشنة، مما يؤدي إلى تآكل المينا وانحسار اللثة
- **انحسار اللثة:** الذي يكشف الجذور، وهي لا تحميها طبقة مينا
- **التآكل الحمضي:** بسبب المشروبات الغازية والحمضيات ومشروبات الطاقة والخل أو ارتجاع المريء
- **صرير الأسنان:** الذي يؤدي إلى تآكل المينا مع الوقت
- **التسوس أو الحشوة المتسربة:** مما يسمح للمؤثرات بالوصول إلى العصب
- **السن المشروخة:** تسبب غالباً ألماً عند العض أو مع البارد
- **بعد العلاج:** مثل التبييض أو الحشوات أو التيجان أو التنظيف العميق، وتزول عادةً خلال بضعة أيام أو أسابيع
- **أمراض اللثة:** التي قد تسبب انحسار اللثة وانكشاف الجذور

متى يجب أن تزورنا:

- حساسية تستمر أكثر من أسبوعين تقريباً
- سن واحدة أكثر حساسية بكثير من البقية
- ألم يستمر طويلاً بعد زوال المؤثر
- ألم نابض، أو ألم يوقظك ليلاً
- ألم عند العض
- تجاويف أو كسور أو بقع داكنة ظاهرة

الألم المستمر أو النابض قد يعني أن العصب متأثر، وقد يحتاج ذلك إلى [علاج العصب](/services/root-canal-treatment). لذا من الأفضل الفحص مبكراً.`,
      },
    },
    {
      heading: {
        en: "Who it affects",
        ar: "من يصاب بها",
      },
      body: {
        en: `Sensitivity can affect anyone, but it's more common in certain groups:

**Adults aged 20 to 50:** sensitivity is common in this age range, often from brushing habits, diet or grinding.

**Older adults:** gum recession becomes more common with age, exposing more root surface.

**People with gum disease or after gum treatment:** recession and exposed roots are common. See [gum disease treatment](/services/gum-disease-treatment).

**People who grind:** worn enamel and small cracks make teeth more sensitive. A [night guard](/services/night-guards) can help.

**People with acid reflux or a high-acid diet:** acid softens enamel over time.

**After whitening:** short-term sensitivity is common and usually fades within a day or two. See [teeth whitening](/services/teeth-whitening).

**After braces:** teeth and gums can be more sensitive for a while.

**Children and teens:** less common, but can happen with new adult teeth, decay or acidic drinks. If your child complains of sensitivity, bring them in for a check.

Whatever your age, you don't have to live with it. Most sensitivity can be eased once we know the cause.`,
        ar: `قد تصيب الحساسية أي شخص، لكنها أكثر شيوعاً لدى فئات معينة:

**البالغون من عمر ٢٠ إلى ٥٠ سنة:** الحساسية شائعة في هذه الفئة العمرية، غالباً بسبب عادات التنظيف أو النظام الغذائي أو الصرير.

**كبار السن:** يصبح انحسار اللثة أكثر شيوعاً مع التقدم في العمر، فينكشف جزء أكبر من الجذور.

**مرضى اللثة أو من خضعوا لعلاجها:** انحسار اللثة وانكشاف الجذور شائعان لديهم. اطلع على [علاج أمراض اللثة](/services/gum-disease-treatment).

**من يصرون على أسنانهم:** تجعل المينا المتآكلة والشروخ الصغيرة الأسنان أكثر حساسية. وقد يساعد [واقي الأسنان الليلي](/services/night-guards).

**من يعانون من ارتجاع المريء أو يتناولون أطعمة عالية الحموضة:** فالحمض يُضعف المينا مع الوقت.

**بعد التبييض:** الحساسية المؤقتة شائعة، وتزول عادةً خلال يوم أو يومين. اطلع على [تبييض الأسنان](/services/teeth-whitening).

**بعد التقويم:** قد تكون الأسنان واللثة أكثر حساسية لفترة.

**الأطفال والمراهقون:** أقل شيوعاً، لكنها قد تحدث مع الأسنان الدائمة الجديدة أو التسوس أو المشروبات الحمضية. وإذا اشتكى طفلك من الحساسية، فأحضره للفحص.

أياً كان عمرك، لا يجب أن تتعايش معها. فمعظم حالات الحساسية يمكن تخفيفها بمجرد معرفة السبب.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `The right treatment depends on the cause:

**Desensitising toothpaste:** contains ingredients that block the tiny channels in dentine or calm the nerve. Use it twice a day, and for extra relief, rub a little onto sensitive areas before bed without rinsing. It usually takes a couple of weeks to work.

**Fluoride varnish:** a protective coating painted on in the clinic. It strengthens enamel and seals exposed dentine. See [dental sealants and fluoride](/services/dental-sealants-fluoride).

**Desensitising treatments:** special liquids or gels applied to sensitive areas to seal the dentine.

**Bonding over exposed roots:** tooth-coloured composite can cover worn areas or exposed root surfaces. See [tooth bonding](/services/tooth-bonding).

**Fillings or crowns:** if decay, a leaking filling or a crack is the cause, we fix the tooth itself with a [tooth-colored filling](/services/tooth-colored-fillings) or a crown.

**Gum treatment:** for sensitivity linked to gum disease or recession.

**Night guard:** for grinding-related wear.

**Root canal treatment:** only when the nerve is inflamed beyond recovery and sensitivity is severe or constant.

We'll start with the simplest option that should work, and step up only if needed.`,
        ar: `يعتمد العلاج المناسب على السبب:

**معجون الأسنان الحساسة:** يحتوي على مكونات تسد القنوات الدقيقة في العاج أو تهدئ العصب. استخدمه مرتين يومياً، ولمزيد من التحسن ادهن قليلاً منه على المناطق الحساسة قبل النوم دون أن تشطفه. ويحتاج عادةً إلى أسبوعين تقريباً ليبدأ مفعوله.

**طلاء الفلورايد:** طبقة واقية توضع في العيادة، تقوّي المينا وتغلق العاج المكشوف. اطلع على [سدادات الأسنان والفلورايد](/services/dental-sealants-fluoride).

**علاجات إزالة الحساسية:** سوائل أو أجلاء خاصة توضع على المناطق الحساسة لإغلاق العاج.

**ترميم الجذور المكشوفة:** يمكن لمادة الكومبوزيت بلون الأسنان أن تغطي المناطق المتآكلة أو أسطح الجذور المكشوفة. اطلع على [الترميم التجميلي](/services/tooth-bonding).

**الحشوات أو التيجان:** إذا كان السبب تسوساً أو حشوة متسربة أو شرخاً، فنعالج السن نفسها بـ[حشوة بلون الأسنان](/services/tooth-colored-fillings) أو تاج.

**علاج اللثة:** للحساسية المرتبطة بأمراض اللثة أو انحسارها.

**الواقي الليلي:** للتآكل الناتج عن الصرير.

**علاج العصب:** فقط عندما يكون العصب ملتهباً بدرجة لا يتعافى منها، وتكون الحساسية شديدة أو مستمرة.

سنبدأ بأبسط خيار يُتوقع أن ينجح، ولا ننتقل إلى غيره إلا عند الحاجة.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's the usual approach:

- **Your story:** we ask what triggers the sensitivity, which teeth are affected, how long it lasts and how long it's been happening. We'll also ask about your diet, brushing and any grinding.
- **Exam:** we check for worn enamel, gum recession, cracks, decay and leaking fillings. We may gently test the teeth with air or cold to find the source.
- **X-rays if needed:** [digital X-rays](/technology/digital-x-rays) help check for decay or problems with the nerve.
- **Your plan:** we explain what's causing your sensitivity and the treatment options.
- **In-clinic treatment:** if needed, we apply a desensitising treatment or varnish, which takes a few minutes. Bonding or fillings may be done the same day or at a separate visit.
- **Home care advice:** we show you how to brush gently and recommend a toothpaste that suits you.
- **Review:** we check how things are going after a few weeks.

Many people notice an improvement within a few weeks of changing their toothpaste and brushing habits. If the sensitivity comes from a specific tooth problem, fixing that tooth usually brings faster relief.`,
        ar: `هذه هي الطريقة المعتادة:

- **قصتك:** نسألك عما يثير الحساسية، والأسنان المتأثرة، ومدة استمرارها، ومنذ متى تحدث. وسنسألك أيضاً عن نظامك الغذائي وطريقة تنظيفك وأي صرير.
- **الفحص:** نتحقق من تآكل المينا وانحسار اللثة والشروخ والتسوس والحشوات المتسربة. وقد نختبر الأسنان بلطف بالهواء أو البارد لتحديد المصدر.
- **الأشعة عند الحاجة:** تساعد [الأشعة الرقمية](/technology/digital-x-rays) في التحقق من التسوس أو مشكلات العصب.
- **خطتك:** نشرح لك سبب الحساسية وخيارات العلاج.
- **العلاج في العيادة:** عند الحاجة، نضع علاجاً لإزالة الحساسية أو طلاءً، ويستغرق ذلك بضع دقائق. وقد يتم الترميم أو الحشو في اليوم نفسه أو في زيارة منفصلة.
- **نصائح العناية المنزلية:** نريك طريقة التنظيف بلطف، ونوصي بمعجون يناسبك.
- **المراجعة:** نتحقق من تطور الحالة بعد بضعة أسابيع.

يلاحظ كثير من الناس تحسناً خلال بضعة أسابيع من تغيير المعجون وعادات التنظيف. وإذا كانت الحساسية ناتجة عن مشكلة في سن معينة، فإن علاج تلك السن يحقق عادةً تحسناً أسرع.`,
      },
    },
    {
      heading: {
        en: "Preventing sensitivity, and why Zaytoon",
        ar: "الوقاية من الحساسية، ولماذا زيتون",
      },
      body: {
        en: `Simple habits make a big difference:

- **Brush gently:** with a soft brush, using small circles rather than hard scrubbing. Electric brushes with a pressure warning can help.
- **Use the right toothpaste:** a desensitising fluoride toothpaste, used twice a day
- **Spit, don't rinse:** after brushing, so the toothpaste keeps working
- **Watch acidic food and drinks:** fizzy drinks, citrus juices and sports drinks. Have them with meals, use a straw, and rinse with water afterwards.
- **Wait before brushing after acid:** give your enamel around 30 minutes to recover after acidic food or drinks
- **Treat grinding:** a night guard protects enamel from wear
- **Look after your gums:** clean between your teeth daily to help prevent recession
- **Keep up your check-ups:** so we can spot worn areas and small problems early

If reflux or frequent vomiting is affecting your teeth, it's worth speaking to your doctor too, as acid from the stomach can wear enamel quickly.

Patients choose Zaytoon for sensitivity because we look for the cause first and start with the gentlest fix that should work.

Wincing at cold drinks? Book a check and we'll find out why.`,
        ar: `العادات البسيطة تصنع فرقاً كبيراً:

- **نظّف أسنانك بلطف:** بفرشاة ناعمة وحركات دائرية صغيرة بدلاً من الفرك القوي. وقد تساعد الفرشاة الكهربائية المزودة بتنبيه للضغط.
- **استخدم المعجون المناسب:** معجون للأسنان الحساسة يحتوي على الفلورايد، مرتين يومياً
- **ابصق دون أن تتمضمض:** بعد التنظيف، حتى يستمر المعجون في عمله
- **انتبه للأطعمة والمشروبات الحمضية:** المشروبات الغازية وعصائر الحمضيات ومشروبات الطاقة. تناولها مع الوجبات، واستخدم المصاصة، واشطف فمك بالماء بعدها.
- **انتظر قبل التنظيف بعد الأحماض:** امنح المينا نحو ٣٠ دقيقة لتتعافى بعد الأطعمة أو المشروبات الحمضية
- **عالج الصرير:** يحمي الواقي الليلي المينا من التآكل
- **اعتنِ بلثتك:** نظّف ما بين أسنانك يومياً للمساعدة في منع انحسار اللثة
- **التزم بالفحوصات:** حتى نكتشف المناطق المتآكلة والمشكلات الصغيرة مبكراً

إذا كان ارتجاع المريء أو القيء المتكرر يؤثر على أسنانك، فمن المفيد التحدث مع طبيبك أيضاً، لأن حمض المعدة قد يُتلف المينا بسرعة.

يختار المرضى زيتون لعلاج الحساسية لأننا نبحث عن السبب أولاً، ونبدأ بألطف حل يُتوقع أن ينجح.

تتألم من المشروبات الباردة؟ احجز فحصاً وسنكتشف السبب.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Will sensitivity go away on its own?", ar: "هل تزول الحساسية من تلقاء نفسها؟" },
      answer: {
        en: "Sometimes, especially after whitening or a new filling. If it lasts more than a couple of weeks, or one tooth is much worse than others, get it checked.",
        ar: "أحياناً، خاصة بعد التبييض أو حشوة جديدة. أما إذا استمرت أكثر من أسبوعين تقريباً، أو كانت سن واحدة أسوأ بكثير من غيرها، فاحرص على فحصها.",
      },
    },
    {
      question: { en: "Does sensitive toothpaste really work?", ar: "هل يفيد معجون الأسنان الحساسة فعلاً؟" },
      answer: {
        en: "For many people, yes. It usually takes a couple of weeks of twice-daily use. If it doesn't help, there may be another cause that needs treating.",
        ar: "لدى كثير من الناس نعم. ويحتاج عادةً إلى أسبوعين تقريباً من الاستخدام مرتين يومياً. وإذا لم يساعد، فقد يكون هناك سبب آخر يحتاج إلى علاج.",
      },
    },
    {
      question: { en: "Is sensitivity a sign of a cavity?", ar: "هل الحساسية علامة على التسوس؟" },
      answer: {
        en: "It can be, but often it's worn enamel or gum recession. An exam and sometimes an X-ray tell us which.",
        ar: "قد تكون كذلك، لكنها غالباً تنتج عن تآكل المينا أو انحسار اللثة. ويخبرنا الفحص، وأحياناً الأشعة، بالسبب.",
      },
    },
    {
      question: { en: "Can whitening make sensitivity worse?", ar: "هل يزيد التبييض الحساسية؟" },
      answer: {
        en: "It can cause temporary sensitivity. If you already have sensitive teeth, tell us before whitening, and we can treat it first or adjust how you whiten.",
        ar: "قد يسبب حساسية مؤقتة. إذا كانت أسنانك حساسة أصلاً، فأخبرنا قبل التبييض، ويمكننا علاجها أولاً أو تعديل طريقة التبييض.",
      },
    },
    {
      question: { en: "How much does sensitivity treatment cost?", ar: "كم تكلفة علاج الحساسية؟" },
      answer: {
        en: "It depends on the cause and the treatment needed. We'll explain the options and the price after your exam.",
        ar: "تعتمد التكلفة على السبب والعلاج المطلوب. سنشرح لك الخيارات والسعر بعد الفحص.",
      },
    },
  ],
};
