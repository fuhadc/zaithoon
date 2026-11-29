import type { LongFormContent } from "./types";

/**
 * Long-form content for the Root Canal Treatment service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const rootCanalTreatmentContent: LongFormContent = {
  summary: {
    en: "Root canal treatment saves a tooth whose nerve is infected or badly inflamed. We clean out the inside of the tooth, seal it and protect it, so you keep your own tooth instead of losing it. It's done under local anaesthetic and usually takes one or two visits.",
    ar: "يُنقذ علاج العصب السن التي أصيب عصبها بالتهاب شديد أو عدوى. ننظف داخل السن ونغلقه ونحميه، فتحتفظ بسنك الطبيعية بدلاً من خلعها. يتم العلاج تحت التخدير الموضعي ويحتاج عادةً إلى زيارة أو زيارتين.",
  },
  facts: [
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 1 to 2", ar: "عادةً زيارة أو زيارتان" },
    },
    {
      label: { en: "Appointment length", ar: "مدة الجلسة" },
      value: { en: "About 60 to 90 minutes", ar: "نحو ٦٠ إلى ٩٠ دقيقة" },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, you stay awake", ar: "موضعي، وتبقى مستيقظاً" },
    },
    {
      label: { en: "Afterwards", ar: "بعد العلاج" },
      value: { en: "Often a crown to protect the tooth", ar: "غالباً تاج لحماية السن" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What root canal treatment is",
        ar: "ما هو علاج العصب",
      },
      body: {
        en: `Inside every tooth there's a soft core called the pulp. It holds the nerve and blood supply, and it runs down through narrow channels in the roots, which are the root canals.

When deep decay, a crack or an old leaking filling lets bacteria reach the pulp, it becomes inflamed or infected. The tooth can't heal that on its own. Left alone, the infection can spread to the bone at the tip of the root and form an abscess.

Root canal treatment removes the damaged pulp, cleans and disinfects the canals, and seals them so bacteria can't get back in. The tooth stays in your mouth and keeps working, it just no longer has a live nerve inside.

Root canals have a reputation for being painful, but that mostly comes from the toothache that leads people to need one. With good anaesthetic, the treatment itself usually feels much like having a filling.`,
        ar: `في داخل كل سن لبّ رخو يحتوي على العصب والأوعية الدموية، ويمتد إلى أسفل عبر قنوات ضيقة داخل الجذور، وهي ما يُعرف بقنوات الجذر.

عندما يصل التسوس العميق أو الشرخ أو حشوة قديمة متسربة بالبكتيريا إلى اللب، يلتهب أو يصاب بعدوى. لا تستطيع السن علاج ذلك وحدها، وإذا تُركت قد تمتد العدوى إلى العظم عند طرف الجذر ويتكون خراج.

يزيل علاج العصب اللب التالف، وينظف القنوات ويعقمها، ثم يغلقها حتى لا تعود البكتيريا إليها. تبقى السن في فمك وتواصل عملها، لكن دون عصب حي بداخلها.

يشتهر علاج العصب بأنه مؤلم، لكن هذه السمعة تأتي غالباً من ألم الأسنان الذي يدفع الناس إليه. مع التخدير الجيد، يشبه العلاج نفسه في الغالب وضع حشوة عادية.`,
      },
    },
    {
      heading: {
        en: "Signs you might need one",
        ar: "علامات تدل على حاجتك إلى علاج العصب",
      },
      body: {
        en: `These are the most common signs that a tooth's nerve is in trouble:

- **Lingering sensitivity:** pain with hot or cold that stays for a while after the drink is gone
- **Throbbing toothache:** especially one that wakes you at night or comes on without a trigger
- **Pain when biting:** a sharp or deep ache when you chew on one tooth
- **Swelling:** a bump or pimple on the gum near the tooth, or swelling in the face
- **A darkening tooth:** often after a knock or injury
- **A bad taste:** from pus draining from an abscess

Sometimes there are no symptoms at all, and we spot the problem on an X-ray during a routine check. A tooth can also stop hurting once the nerve has died, which doesn't mean the infection has gone.

If you have facial swelling, a fever or trouble swallowing, contact us the same day or see our [emergency dental care](/services/emergency-dental-care) page. Infections like that need prompt attention.`,
        ar: `هذه أكثر العلامات شيوعاً على أن عصب السن يعاني من مشكلة:

- **حساسية تدوم:** ألم مع الساخن أو البارد يستمر فترة بعد انتهاء المشروب
- **ألم نابض:** خاصة إذا أيقظك ليلاً أو ظهر دون سبب واضح
- **ألم عند العض:** ألم حاد أو عميق عند المضغ على سن معينة
- **تورم:** انتفاخ أو بثرة على اللثة قرب السن، أو تورم في الوجه
- **تغير لون السن إلى الأغمق:** غالباً بعد ضربة أو إصابة
- **طعم سيئ في الفم:** بسبب خروج صديد من الخراج

أحياناً لا تظهر أي أعراض على الإطلاق، ونكتشف المشكلة في صورة أشعة أثناء فحص روتيني. وقد يتوقف ألم السن بعد موت العصب، وهذا لا يعني أن العدوى زالت.

إذا كان لديك تورم في الوجه أو حمى أو صعوبة في البلع، فتواصل معنا في اليوم نفسه أو اطلع على صفحة [علاج الأسنان الطارئ](/services/emergency-dental-care). هذه العدوى تحتاج إلى علاج سريع.`,
      },
    },
    {
      heading: {
        en: "Who it's for",
        ar: "لمن يناسب علاج العصب",
      },
      body: {
        en: `Root canal treatment is for anyone with an inflamed or infected nerve in a tooth that's still worth saving. That's most teeth, as long as enough healthy tooth is left to rebuild and the gum and bone around it are in reasonable shape.

**Adults:** the most common patients, often with a tooth that's had large fillings over the years or a crack that has reached the nerve.

**Children and teens:** adult teeth in young people can be treated the same way. For baby teeth, a simpler procedure on the nerve is often used. See [pediatric dentistry](/services/pediatric-dentistry).

**When a tooth can't be saved:** if a tooth is split down the root, broken below the gum, or has very little structure left, root canal treatment may not be the right call. In that case we'll talk about [tooth extraction](/services/tooth-extraction) and the ways to replace the tooth, like [dental implants](/services/dental-implants) or a bridge.

Saving your own tooth is usually the best option when it's possible. A natural tooth keeps your bite stable, and you avoid the cost and time of replacing it.`,
        ar: `علاج العصب مناسب لكل من لديه عصب ملتهب أو مصاب بعدوى في سن ما زالت تستحق الإنقاذ. وهذا ينطبق على معظم الأسنان، ما دام هناك جزء سليم كافٍ لإعادة بنائها، وكانت اللثة والعظم حولها بحالة مقبولة.

**البالغون:** هم الأكثر حاجة إليه، غالباً بسبب سن خضعت لحشوات كبيرة على مر السنين أو شرخ وصل إلى العصب.

**الأطفال والمراهقون:** يمكن علاج الأسنان الدائمة لدى الصغار بالطريقة نفسها. أما الأسنان اللبنية فغالباً ما يُستخدم لها إجراء أبسط على العصب. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

**عندما لا يمكن إنقاذ السن:** إذا كانت السن مشقوقة حتى الجذر، أو مكسورة تحت مستوى اللثة، أو لم يتبقَّ منها إلا القليل، فقد لا يكون علاج العصب هو القرار الصحيح. في هذه الحالة سنتحدث عن [خلع السن](/services/tooth-extraction) وطرق تعويضها، مثل [زراعة الأسنان](/services/dental-implants) أو الجسر.

إنقاذ سنك الطبيعية هو الخيار الأفضل عادةً متى كان ممكناً، فالسن الطبيعية تحافظ على استقرار عضتك، وتجنبك تكلفة التعويض ووقته.`,
      },
    },
    {
      heading: {
        en: "Your treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `Not every painful tooth needs the same fix. Depending on what we find, these are the usual options:

**A filling:** if the decay hasn't reached the nerve yet and the nerve is only mildly irritated, a [tooth-colored filling](/services/tooth-colored-fillings) may be enough. Catching decay early is how you avoid a root canal.

**Root canal treatment:** for a nerve that's infected or too inflamed to recover. This is the standard way to save the tooth.

**Re-treatment:** a tooth that had a root canal years ago can become infected again, often because of a leaking crown or a canal that was hard to reach. It can usually be re-treated.

**Extraction:** when the tooth can't be restored, removing it may be the better long-term choice. We'll then plan how to fill the gap.

**Protecting the tooth afterwards:** back teeth that have had a root canal are more likely to crack, so most need a [dental crown](/services/dental-crowns). Front teeth sometimes only need a filling.

We'll explain which option fits your tooth, show you the X-ray, and give you the price of each before you decide.`,
        ar: `لا تحتاج كل سن مؤلمة إلى العلاج نفسه. بحسب ما نجده، هذه هي الخيارات المعتادة:

**الحشوة:** إذا لم يصل التسوس إلى العصب بعد وكان العصب متهيجاً بشكل بسيط، فقد تكفي [حشوة بلون الأسنان](/services/tooth-colored-fillings). اكتشاف التسوس مبكراً هو ما يجنبك علاج العصب.

**علاج العصب:** للعصب المصاب بعدوى أو الملتهب بدرجة لا يتعافى منها. هذه هي الطريقة المعتادة لإنقاذ السن.

**إعادة علاج العصب:** قد تصاب سن عولج عصبها قبل سنوات بالعدوى مرة أخرى، غالباً بسبب تاج متسرب أو قناة كان الوصول إليها صعباً. ويمكن عادةً إعادة علاجها.

**الخلع:** عندما لا يمكن ترميم السن، قد يكون خلعها هو الخيار الأفضل على المدى الطويل، ثم نخطط لتعويض الفراغ.

**حماية السن بعد العلاج:** الأسنان الخلفية التي عولج عصبها أكثر عرضة للتشقق، لذا يحتاج معظمها إلى [تاج](/services/dental-crowns). أما الأسنان الأمامية فقد تكفيها حشوة أحياناً.

سنشرح لك الخيار المناسب لسنك، ونريك صورة الأشعة، ونعطيك سعر كل خيار قبل أن تقرر.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Here's what usually happens:

- **Assessment:** we examine the tooth and take [digital X-rays](/technology/digital-x-rays) to see the roots and the bone around them. For teeth with complex roots, a [CBCT 3D scan](/technology/cbct-3d-imaging) can show canals a flat X-ray might miss.
- **Numbing:** we make sure the tooth is properly numb before starting. If you feel anything, tell us and we'll top it up.
- **Isolation:** a thin rubber sheet goes around the tooth to keep it clean and dry, and to stop anything going down your throat.
- **Cleaning the canals:** we remove the damaged pulp, then shape and disinfect each canal.
- **Sealing:** the canals are filled with a rubber-like material and sealed. If the infection is severe, we may place a medicine inside for a week or two and finish at a second visit.
- **Rebuilding:** the tooth gets a filling, and later a crown if it needs one.

Most root canals take one or two visits of about 60 to 90 minutes. Back teeth with more roots take longer than front teeth. If a crown is needed, that usually follows a couple of weeks later.`,
        ar: `هذا ما يحدث عادةً:

- **التقييم:** نفحص السن ونلتقط [صور أشعة رقمية](/technology/digital-x-rays) لرؤية الجذور والعظم حولها. وفي الأسنان ذات الجذور المعقدة، قد يكشف [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) قنوات لا تظهر في الأشعة العادية.
- **التخدير:** نتأكد من أن السن مخدرة جيداً قبل البدء. إذا شعرت بأي شيء فأخبرنا وسنزيد التخدير.
- **العزل:** نضع غطاءً مطاطياً رقيقاً حول السن لإبقائها نظيفة وجافة، ولمنع وصول أي شيء إلى حلقك.
- **تنظيف القنوات:** نزيل اللب التالف، ثم نشكّل كل قناة ونعقمها.
- **الإغلاق:** تُملأ القنوات بمادة مطاطية وتُغلق. إذا كانت العدوى شديدة، فقد نضع دواءً داخل السن لأسبوع أو أسبوعين ثم نكمل في زيارة ثانية.
- **إعادة البناء:** توضع للسن حشوة، ثم تاج لاحقاً إذا احتاجت إليه.

يحتاج معظم حالات علاج العصب إلى زيارة أو زيارتين مدة كل منهما نحو ٦٠ إلى ٩٠ دقيقة. تستغرق الأسنان الخلفية ذات الجذور المتعددة وقتاً أطول من الأمامية. وإذا احتاجت السن إلى تاج، يكون ذلك عادةً بعد أسبوعين تقريباً.`,
      },
    },
    {
      heading: {
        en: "Aftercare, and why patients choose Zaytoon",
        ar: "العناية بعد العلاج، ولماذا يختارنا المرضى",
      },
      body: {
        en: `Once the numbness wears off, the tooth may feel tender for a few days, especially when you bite. That's normal and usually settles with regular pain relief. The sharp, throbbing pain from the infection should ease quickly.

A few things help while it heals:

- Avoid chewing hard food on that tooth until it has its final filling or crown
- Keep brushing and cleaning between your teeth as normal
- Take any medicine exactly as we prescribe it
- Call us if swelling gets worse, or if pain is still increasing after a few days

A tooth that's had a root canal can't get toothache in the same way again, but it can still get decay or gum disease, so keep up your [dental exams](/services/dental-exam) and cleanings. With a good seal and a protective crown, a treated tooth can last for many years.

Patients come to us because we take the time to get you properly numb, explain what we see on the X-ray, and tell you honestly whether a tooth is worth saving. If it is, we'll do our best to keep it.

Toothache that won't settle? Book an appointment and we'll find out what's going on.`,
        ar: `بعد زوال التخدير، قد تشعر بألم خفيف في السن لبضعة أيام، خاصة عند العض. هذا أمر طبيعي ويخف عادةً مع المسكنات العادية. أما الألم الحاد النابض الناتج عن العدوى فيُفترض أن يهدأ سريعاً.

بعض الأمور تساعد خلال فترة الشفاء:

- تجنب مضغ الطعام الصلب على تلك السن حتى توضع لها الحشوة النهائية أو التاج
- استمر في تنظيف أسنانك وما بينها كالمعتاد
- تناول أي دواء كما نصفه لك تماماً
- اتصل بنا إذا زاد التورم، أو إذا استمر الألم في الازدياد بعد بضعة أيام

السن التي عولج عصبها لا تتألم بالطريقة نفسها مرة أخرى، لكنها قد تتسوس أو تتأثر بأمراض اللثة، لذا التزم بـ[فحوصات الأسنان](/services/dental-exam) والتنظيف الدوري. ومع إغلاق جيد وتاج يحميها، يمكن أن تدوم السن المعالجة سنوات طويلة.

يأتينا المرضى لأننا نأخذ الوقت الكافي لتخديرك جيداً، ونشرح لك ما نراه في صورة الأشعة، ونخبرك بصراحة إن كانت السن تستحق الإنقاذ. وإن كانت كذلك، فسنبذل جهدنا للحفاظ عليها.

ألم أسنان لا يهدأ؟ احجز موعدك وسنكتشف السبب.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Is a root canal painful?", ar: "هل علاج العصب مؤلم؟" },
      answer: {
        en: "With good local anaesthetic, most people say it feels much like having a filling. The tooth may be tender for a few days afterwards, which regular pain relief usually handles.",
        ar: "مع التخدير الموضعي الجيد، يقول معظم المرضى إنه يشبه وضع حشوة عادية. قد تكون السن حساسة لبضعة أيام بعده، وتكفي المسكنات العادية للتعامل مع ذلك عادةً.",
      },
    },
    {
      question: { en: "Can't I just have the tooth pulled?", ar: "ألا يمكنني خلع السن ببساطة؟" },
      answer: {
        en: "You can, but a missing tooth often leads to drifting teeth and bone loss, and replacing it costs more than saving it. If the tooth can be saved, it's usually the better choice.",
        ar: "يمكنك ذلك، لكن فقدان السن يؤدي غالباً إلى تحرك الأسنان المجاورة وفقدان العظم، وتعويضها يكلف أكثر من إنقاذها. إذا كان يمكن إنقاذ السن، فهذا هو الخيار الأفضل عادةً.",
      },
    },
    {
      question: { en: "Will I need a crown afterwards?", ar: "هل سأحتاج إلى تاج بعد العلاج؟" },
      answer: {
        en: "Most back teeth do, because they take a lot of chewing force and are more likely to crack after a root canal. Front teeth sometimes only need a filling. We'll tell you which applies.",
        ar: "تحتاج معظم الأسنان الخلفية إلى تاج، لأنها تتحمل قوة مضغ كبيرة وتصبح أكثر عرضة للتشقق بعد علاج العصب. أما الأمامية فقد تكفيها حشوة أحياناً، وسنخبرك بما ينطبق على حالتك.",
      },
    },
    {
      question: { en: "How long does a treated tooth last?", ar: "كم تدوم السن بعد علاج العصب؟" },
      answer: {
        en: "With a good seal, a protective crown and regular check-ups, a treated tooth can last many years. Looking after the gum and the rest of the tooth matters as much as the treatment.",
        ar: "مع إغلاق جيد وتاج يحميها ومراجعات دورية، يمكن أن تدوم السن المعالجة سنوات طويلة. والعناية باللثة وبقية السن مهمة بقدر أهمية العلاج نفسه.",
      },
    },
    {
      question: { en: "How much does root canal treatment cost?", ar: "كم تكلفة علاج العصب؟" },
      answer: {
        en: "It depends on the tooth, how many canals it has and whether it needs a crown. We'll give you the full price after examining the tooth and before we start.",
        ar: "تعتمد التكلفة على السن وعدد قنواتها وما إذا كانت تحتاج إلى تاج. سنعطيك السعر الكامل بعد فحص السن وقبل أن نبدأ.",
      },
    },
  ],
};
