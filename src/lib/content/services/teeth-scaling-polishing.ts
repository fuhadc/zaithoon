import type { LongFormContent } from "./types";

/**
 * Long-form content for the Teeth Scaling & Polishing service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const teethScalingPolishingContent: LongFormContent = {
  summary: {
    en: "Scaling and polishing is a professional clean that removes the hard tartar and stains your toothbrush can't shift. It helps keep your gums healthy and leaves your teeth feeling smooth. Most people need one every 6 months, and a visit takes about 30 to 45 minutes.",
    ar: "تنظيف الجير والتلميع تنظيف احترافي يزيل الجير المتصلب والتصبغات التي لا تزيلها فرشاتك. يساعد على الحفاظ على صحة اللثة ويترك أسنانك ناعمة الملمس. يحتاج معظم الناس إليه كل ٦ أشهر، وتستغرق الزيارة نحو ٣٠ إلى ٤٥ دقيقة.",
  },
  facts: [
    {
      label: { en: "Visit length", ar: "مدة الزيارة" },
      value: { en: "About 30 to 45 minutes", ar: "نحو ٣٠ إلى ٤٥ دقيقة" },
    },
    {
      label: { en: "How often", ar: "عدد المرات" },
      value: { en: "Usually every 6 months", ar: "عادةً كل ٦ أشهر" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Not usually needed", ar: "لا يُحتاج إليه عادةً" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: { en: "Tartar, stains, mild gum bleeding", ar: "الجير، التصبغات، نزيف اللثة البسيط" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What scaling and polishing is",
        ar: "ما هو تنظيف الجير والتلميع",
      },
      body: {
        en: `Every day, a soft, sticky film of bacteria called plaque builds up on your teeth. Brushing and flossing remove most of it, but no one gets it all. The plaque left behind slowly hardens into tartar, also called calculus, usually along the gum line and behind the lower front teeth.

Once plaque has turned into tartar, a toothbrush can't remove it. Tartar has a rough surface that collects even more plaque, and it irritates the gums. Over time that leads to red, swollen gums that bleed easily, which is the start of gum disease.

Scaling is the part of the clean that removes tartar from your teeth, both above the gum line and just below it. Polishing comes next and smooths the tooth surfaces, removing surface stains from things like tea, coffee and smoking, and making it harder for plaque to stick.

It's one of the simplest and most useful things you can do for your mouth. Most people walk out with teeth that feel noticeably smoother and cleaner.`,
        ar: `تتراكم كل يوم على أسنانك طبقة رخوة لزجة من البكتيريا تُسمى البلاك. يزيل التنظيف بالفرشاة والخيط معظمها، لكن لا أحد يزيلها كلها. وتتصلب البلاك المتبقية ببطء لتصبح جيراً، غالباً على طول خط اللثة وخلف الأسنان الأمامية السفلية.

عندما تتحول البلاك إلى جير، لا تستطيع الفرشاة إزالته. سطح الجير خشن يجمع مزيداً من البلاك ويهيّج اللثة، ومع الوقت يؤدي ذلك إلى لثة حمراء منتفخة تنزف بسهولة، وهي بداية أمراض اللثة.

إزالة الجير هي الجزء من التنظيف الذي يزيل الجير عن الأسنان، فوق خط اللثة وتحته بقليل. ثم يأتي التلميع ليجعل أسطح الأسنان ناعمة، ويزيل التصبغات السطحية الناتجة عن الشاي والقهوة والتدخين، ويصعّب التصاق البلاك.

إنه من أبسط وأنفع ما يمكنك فعله لفمك، ويغادر معظم الناس بأسنان يشعرون بأنها أنعم وأنظف بشكل واضح.`,
      },
    },
    {
      heading: {
        en: "Signs you're due a clean",
        ar: "علامات تدل على حاجتك إلى التنظيف",
      },
      body: {
        en: `You don't need to wait for a problem to book a clean, but these are common signs that tartar has built up:

- **Bleeding gums:** pink in the sink when you brush or floss
- **Red or puffy gums:** especially along the edge where the gum meets the tooth
- **Bad breath:** that comes back soon after brushing
- **Rough or hard deposits:** you can feel them with your tongue, often behind the lower front teeth
- **Yellow or brown build-up:** visible along the gum line
- **Surface stains:** from tea, coffee, smoking or certain foods

Bleeding gums are often the first sign people notice, and they're easy to ignore. Healthy gums don't bleed. If yours do, it usually means they're inflamed, and a clean is often all it takes to settle them.

If your gums have pulled back from your teeth, your teeth feel loose, or you've had gum problems before, you may need more than a routine clean. In that case we'll talk about [deep cleaning](/services/deep-cleaning) or [gum disease treatment](/services/gum-disease-treatment).`,
        ar: `لا تحتاج إلى انتظار مشكلة لتحجز موعد التنظيف، لكن هذه علامات شائعة على تراكم الجير:

- **نزيف اللثة:** لون وردي في الحوض عند تنظيف أسنانك بالفرشاة أو الخيط
- **لثة حمراء أو منتفخة:** خاصة عند الحافة التي تلتقي فيها اللثة بالسن
- **رائحة الفم الكريهة:** التي تعود سريعاً بعد التنظيف
- **ترسبات خشنة أو صلبة:** تشعر بها بلسانك، غالباً خلف الأسنان الأمامية السفلية
- **ترسبات صفراء أو بنية:** تظهر على طول خط اللثة
- **تصبغات سطحية:** من الشاي أو القهوة أو التدخين أو بعض الأطعمة

نزيف اللثة غالباً أول علامة يلاحظها الناس، ومن السهل تجاهله. اللثة السليمة لا تنزف، فإذا كانت لثتك تنزف فهذا يعني عادةً أنها ملتهبة، وغالباً ما يكفي التنظيف لتهدئتها.

إذا انحسرت لثتك عن أسنانك، أو شعرت بتخلخل أسنانك، أو عانيت من مشكلات في اللثة من قبل، فقد تحتاج إلى أكثر من تنظيف روتيني. في هذه الحالة سنتحدث عن [التنظيف العميق](/services/deep-cleaning) أو [علاج أمراض اللثة](/services/gum-disease-treatment).`,
      },
    },
    {
      heading: {
        en: "Who it's for, and how often",
        ar: "لمن يناسب، وكم مرة",
      },
      body: {
        en: `Scaling and polishing is for almost everyone with teeth, from older children through to adults of any age.

**Most adults:** every 6 months works well alongside your [dental exam](/services/dental-exam). It keeps tartar from building up enough to cause gum problems.

**People who build tartar quickly:** some people form tartar faster than others, often because of their saliva. Every 3 to 4 months may suit you better.

**Smokers and heavy tea or coffee drinkers:** more frequent cleans help keep stains and tartar under control.

**During pregnancy:** hormone changes make gums more likely to swell and bleed. A clean during pregnancy is safe and often helpful. Let us know you're pregnant when you book.

**People with braces, implants or bridges:** these make cleaning trickier at home, so regular professional cleans are especially useful.

**People with diabetes:** gum health and blood sugar affect each other, so keeping your gums healthy is extra important.

**Children:** usually need a simple polish rather than scaling, unless tartar has built up. See [pediatric dentistry](/services/pediatric-dentistry).

We'll recommend how often you should come based on your own mouth, not a fixed rule.`,
        ar: `تنظيف الجير والتلميع مناسب لكل من لديه أسنان تقريباً، من الأطفال الأكبر سناً حتى البالغين في أي عمر.

**معظم البالغين:** التنظيف كل ٦ أشهر مع [فحص الأسنان](/services/dental-exam) خيار مناسب، فهو يمنع تراكم الجير بدرجة تسبب مشكلات في اللثة.

**من يتكون لديهم الجير بسرعة:** يتكون الجير لدى بعض الناس أسرع من غيرهم، غالباً بسبب طبيعة اللعاب. وقد يناسبك التنظيف كل ٣ إلى ٤ أشهر.

**المدخنون ومن يكثرون من الشاي أو القهوة:** يساعد التنظيف المتكرر على التحكم في التصبغات والجير.

**أثناء الحمل:** تجعل التغيرات الهرمونية اللثة أكثر عرضة للانتفاخ والنزيف. التنظيف أثناء الحمل آمن ومفيد غالباً، فأخبرينا بحملك عند الحجز.

**من لديهم تقويم أو زراعة أو جسور:** تجعل هذه التركيبات التنظيف في المنزل أصعب، لذا يكون التنظيف الاحترافي المنتظم مفيداً بشكل خاص.

**مرضى السكري:** تؤثر صحة اللثة ومستوى السكر في الدم على بعضهما، لذا تزداد أهمية الحفاظ على صحة اللثة.

**الأطفال:** يحتاجون عادةً إلى تلميع بسيط بدلاً من إزالة الجير، إلا إذا تراكم لديهم. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

سنوصي بعدد مرات زيارتك بناءً على حالة فمك أنت، وليس وفق قاعدة ثابتة.`,
      },
    },
    {
      heading: {
        en: "Types of clean",
        ar: "أنواع التنظيف",
      },
      body: {
        en: `Not every clean is the same. Depending on what we find, it might be one of these:

**Routine scale and polish:** for healthy gums or mild inflammation. Tartar is removed above and just below the gum line, then the teeth are polished.

**Ultrasonic scaling:** a fine tip that vibrates and sprays a little water to break tartar off quickly. It's the main tool for most cleans. Hand instruments are then used to finish off smaller deposits.

**Stain removal and air polishing:** for heavier surface stains, a fine powder and water spray can lift discolouration more effectively than a standard polish.

**Deep cleaning:** if there's tartar well below the gum and the gums have started to pull away from the teeth, a deeper clean is needed, often under local anaesthetic. See [deep cleaning](/services/deep-cleaning).

A clean isn't the same as whitening. Polishing removes surface stains and brings back your teeth's natural shade, but it won't make them lighter than that. If you'd like a brighter shade, ask about [teeth whitening](/services/teeth-whitening), which works best on freshly cleaned teeth.`,
        ar: `ليس كل تنظيف متشابهاً. بحسب ما نجده، قد يكون أحد الأنواع التالية:

**تنظيف الجير والتلميع الروتيني:** للثة السليمة أو الالتهاب البسيط. يُزال الجير فوق خط اللثة وتحته بقليل، ثم تُلمّع الأسنان.

**إزالة الجير بالموجات فوق الصوتية:** طرف دقيق يهتز ويرش قليلاً من الماء لتفتيت الجير بسرعة. وهو الأداة الأساسية في معظم جلسات التنظيف، ثم تُستخدم أدوات يدوية لإزالة الترسبات الأصغر.

**إزالة التصبغات والتلميع بالرذاذ:** للتصبغات السطحية الأكثر كثافة، يمكن لرذاذ من مسحوق ناعم وماء أن يزيل تغير اللون بفعالية أكبر من التلميع العادي.

**التنظيف العميق:** إذا كان هناك جير عميق تحت اللثة وبدأت اللثة بالابتعاد عن الأسنان، فتحتاج إلى تنظيف أعمق، غالباً تحت التخدير الموضعي. اطلع على [التنظيف العميق](/services/deep-cleaning).

التنظيف يختلف عن التبييض. يزيل التلميع التصبغات السطحية ويعيد لأسنانك لونها الطبيعي، لكنه لا يجعلها أفتح من ذلك. وإذا أردت لوناً أفتح، فاسأل عن [تبييض الأسنان](/services/teeth-whitening)، الذي ينجح أكثر على الأسنان المنظفة حديثاً.`,
      },
    },
    {
      heading: {
        en: "How a clean works at Zaytoon",
        ar: "خطوات التنظيف في زيتون",
      },
      body: {
        en: `Here's what happens at a typical visit:

- **Quick check:** we look at your teeth and gums and ask about any bleeding, sensitivity or concerns. If you're due one, this is a good time for your full dental exam.
- **Gum check:** where needed, we gently measure the small space between your gums and teeth. This tells us whether a routine clean is enough.
- **Scaling:** the ultrasonic scaler removes tartar, with hand tools to finish. You'll feel vibration and some water spray, and you can raise your hand any time you want a break.
- **Polishing:** a soft rotating cup and polishing paste smooth the teeth and remove surface stains.
- **Flossing and advice:** we floss between your teeth and show you any spots your brush is missing.

A clean usually takes about 30 to 45 minutes. If there's a lot of tartar, we may split it over two visits.

Most people find a clean comfortable. If your teeth are sensitive, tell us, and we can use numbing gel or adjust how we work.`,
        ar: `هذا ما يحدث في الزيارة المعتادة:

- **فحص سريع:** نفحص أسنانك ولثتك ونسألك عن أي نزيف أو حساسية أو مخاوف. وإذا حان موعد فحصك الكامل، فهذا وقت مناسب له.
- **فحص اللثة:** عند الحاجة، نقيس بلطف المسافة الصغيرة بين لثتك وأسنانك، فنعرف ما إذا كان التنظيف الروتيني كافياً.
- **إزالة الجير:** يزيل جهاز الموجات فوق الصوتية الجير، ثم نكمل بالأدوات اليدوية. ستشعر باهتزاز وبعض رذاذ الماء، ويمكنك رفع يدك في أي وقت تريد فيه استراحة.
- **التلميع:** يجعل كوب دوّار ناعم مع معجون التلميع الأسنان ناعمة ويزيل التصبغات السطحية.
- **الخيط والنصائح:** ننظف ما بين أسنانك بالخيط، ونريك الأماكن التي لا تصلها فرشاتك.

يستغرق التنظيف عادةً نحو ٣٠ إلى ٤٥ دقيقة. وإذا كان الجير كثيراً، فقد نقسمه على زيارتين.

يجد معظم الناس التنظيف مريحاً. وإذا كانت أسنانك حساسة فأخبرنا، ويمكننا استخدام جل مخدر أو تعديل طريقة عملنا.`,
      },
    },
    {
      heading: {
        en: "Keeping teeth clean between visits, and why Zaytoon",
        ar: "الحفاظ على نظافة الأسنان بين الزيارات، ولماذا زيتون",
      },
      body: {
        en: `Your gums may feel a little tender for a day or so after a clean, and your teeth may be slightly sensitive to cold. This passes quickly. If your gums were inflamed, any bleeding usually settles within a week or two of better cleaning at home.

What you do every day decides how much tartar builds up before your next visit:

- Brush twice a day for two minutes with a fluoride toothpaste
- Angle the brush toward the gum line, where plaque collects
- Clean between your teeth once a day with floss or interdental brushes
- Don't rinse straight after brushing, so the fluoride can keep working
- Cut down on sugary snacks and drinks between meals

An electric toothbrush can help if you find it hard to reach the back teeth. We're happy to show you which size of interdental brush suits your teeth.

Patients choose Zaytoon for cleans because we take our time, check your gums properly rather than just polishing, and give you practical tips that fit your own mouth.

Due a clean? Book an appointment and leave with fresher, smoother teeth.`,
        ar: `قد تشعر بألم خفيف في اللثة ليوم تقريباً بعد التنظيف، وقد تكون أسنانك حساسة قليلاً للبارد، وهذا يزول سريعاً. وإذا كانت لثتك ملتهبة، فإن أي نزيف يهدأ عادةً خلال أسبوع أو أسبوعين من تحسين التنظيف في المنزل.

ما تفعله كل يوم يحدد كمية الجير التي تتراكم قبل زيارتك التالية:

- نظّف أسنانك مرتين يومياً لمدة دقيقتين بمعجون يحتوي على الفلورايد
- وجّه الفرشاة نحو خط اللثة، حيث تتجمع البلاك
- نظّف ما بين أسنانك مرة يومياً بالخيط أو فرشاة ما بين الأسنان
- لا تتمضمض مباشرة بعد التنظيف، حتى يستمر الفلورايد في عمله
- قلّل من الوجبات الخفيفة والمشروبات السكرية بين الوجبات

قد تساعدك الفرشاة الكهربائية إذا كنت تجد صعوبة في الوصول إلى الأسنان الخلفية، ويسعدنا أن نريك مقاس فرشاة ما بين الأسنان المناسب لأسنانك.

يختار المرضى زيتون للتنظيف لأننا نأخذ وقتنا، ونفحص لثتك جيداً بدلاً من الاكتفاء بالتلميع، ونقدم لك نصائح عملية تناسب فمك أنت.

حان موعد التنظيف؟ احجز موعدك وغادر بأسنان أنظف وأنعم.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does scaling hurt?", ar: "هل إزالة الجير مؤلمة؟" },
      answer: {
        en: "Most people find it comfortable. You'll feel vibration and water spray. If your teeth or gums are sensitive, tell us and we can use numbing gel or adjust how we work.",
        ar: "يجدها معظم الناس مريحة. ستشعر باهتزاز ورذاذ ماء. وإذا كانت أسنانك أو لثتك حساسة فأخبرنا، ويمكننا استخدام جل مخدر أو تعديل طريقة عملنا.",
      },
    },
    {
      question: { en: "Does scaling damage the enamel?", ar: "هل تضر إزالة الجير بمينا الأسنان؟" },
      answer: {
        en: "No. Scaling removes tartar sitting on the tooth, not the tooth itself. Done properly, it's safe for your enamel.",
        ar: "لا. إزالة الجير تزيل الترسبات الموجودة على السن، وليس السن نفسها. وعند إجرائها بشكل صحيح تكون آمنة على المينا.",
      },
    },
    {
      question: { en: "Why do my teeth feel strange or have gaps afterwards?", ar: "لماذا أشعر بفراغات بين أسناني بعد التنظيف؟" },
      answer: {
        en: "Tartar can fill the spaces between teeth. Once it's removed, you may notice those natural spaces again. Your gums usually tighten up as they heal.",
        ar: "قد يملأ الجير المسافات بين الأسنان، وعند إزالته قد تلاحظ هذه المسافات الطبيعية من جديد. وغالباً ما تشتد اللثة مع تعافيها.",
      },
    },
    {
      question: { en: "Will a clean make my teeth whiter?", ar: "هل سيجعل التنظيف أسناني أكثر بياضاً؟" },
      answer: {
        en: "It removes surface stains and brings back your natural shade, which often looks brighter. To go lighter than your natural colour, you'd need whitening.",
        ar: "يزيل التصبغات السطحية ويعيد لأسنانك لونها الطبيعي، الذي يبدو غالباً أكثر إشراقاً. أما لتصبح أفتح من لونك الطبيعي، فستحتاج إلى التبييض.",
      },
    },
    {
      question: { en: "How much does a scale and polish cost?", ar: "كم تكلفة تنظيف الجير والتلميع؟" },
      answer: {
        en: "It depends on the type of clean you need. We'll let you know the price after a quick look at your teeth and gums.",
        ar: "تعتمد التكلفة على نوع التنظيف الذي تحتاجه. سنخبرك بالسعر بعد نظرة سريعة على أسنانك ولثتك.",
      },
    },
  ],
};
