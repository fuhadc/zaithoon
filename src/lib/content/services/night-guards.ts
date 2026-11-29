import type { LongFormContent } from "./types";

/**
 * Long-form content for the Night Guards service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const nightGuardsContent: LongFormContent = {
  summary: {
    en: "A night guard is a custom-fitted mouthguard you wear while you sleep to protect your teeth from grinding and clenching. It takes the pressure off your teeth and jaw, and helps prevent chipped teeth and broken dental work. We make each guard from a digital scan, so it fits closely and comfortably.",
    ar: "واقي الأسنان الليلي واقٍ مصنوع خصيصاً لفمك ترتديه أثناء النوم لحماية أسنانك من الصرير والضغط عليها. يخفف الضغط عن أسنانك وفكك، ويساعد على منع تكسر الأسنان وتلف الترميمات. نصنع كل واقٍ من مسح رقمي حتى يلائم أسنانك بدقة وراحة.",
  },
  facts: [
    {
      label: { en: "Made from", ar: "يُصنع من" },
      value: { en: "Digital 3D scan", ar: "مسح رقمي ثلاثي الأبعاد" },
    },
    {
      label: { en: "Visits", ar: "عدد الزيارات" },
      value: { en: "Usually 2", ar: "عادةً زيارتان" },
    },
    {
      label: { en: "Wear", ar: "الارتداء" },
      value: { en: "At night, while sleeping", ar: "ليلاً أثناء النوم" },
    },
    {
      label: { en: "Best for", ar: "الأنسب لـ" },
      value: { en: "Grinding, clenching, protecting dental work", ar: "الصرير، الضغط على الأسنان، حماية الترميمات" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a night guard is",
        ar: "ما هو واقي الأسنان الليلي",
      },
      body: {
        en: `Many people grind or clench their teeth at night without knowing it. This habit is called bruxism. During sleep, the jaw muscles can press the teeth together with far more force than normal chewing, sometimes for long periods.

Over time, that pressure wears down enamel, chips edges, cracks teeth and fillings, and can make the jaw muscles sore. It also shortens the life of crowns, veneers and implants.

A night guard is a thin, custom-made appliance that fits over your upper or lower teeth. It sits between your teeth while you sleep, so they grind against the guard instead of against each other. A good guard also spreads the force more evenly, which can ease pressure on your jaw muscles and joints.

A night guard doesn't stop the habit itself, but it protects your teeth and dental work from the damage it causes. At Zaytoon, we make each guard from a scan on our [intraoral 3D scanner](/technology/intraoral-3d-scanner), so it fits your teeth closely and stays in place through the night.`,
        ar: `يصر كثير من الناس على أسنانهم أو يضغطون عليها ليلاً دون أن يعرفوا، وتُسمى هذه العادة صرير الأسنان. وأثناء النوم قد تضغط عضلات الفك على الأسنان بقوة تفوق المضغ العادي بكثير، وأحياناً لفترات طويلة.

مع الوقت يؤدي هذا الضغط إلى تآكل المينا، وكسر حواف الأسنان، وتشقق الأسنان والحشوات، وقد يسبب ألماً في عضلات الفك. كما يقصّر عمر التيجان والقشور والزرعات.

واقي الأسنان الليلي جهاز رقيق مصنوع خصيصاً يُركّب فوق أسنانك العلوية أو السفلية. يستقر بين أسنانك أثناء النوم، فتحتك الأسنان بالواقي بدلاً من أن تحتك ببعضها. والواقي الجيد يوزع القوة أيضاً بشكل أكثر توازناً، مما قد يخفف الضغط على عضلات الفك ومفاصله.

لا يوقف الواقي الليلي العادة نفسها، لكنه يحمي أسنانك وترميماتك من الضرر الذي تسببه. في زيتون نصنع كل واقٍ من مسح على [الماسح الفموي ثلاثي الأبعاد](/technology/intraoral-3d-scanner)، حتى يلائم أسنانك بدقة ويبقى في مكانه طوال الليل.`,
      },
    },
    {
      heading: {
        en: "Signs you might be grinding",
        ar: "علامات تدل على أنك تصر على أسنانك",
      },
      body: {
        en: `Because grinding usually happens during sleep, you might only find out from the effects. Common signs include:

- **Worn or flat teeth:** edges that look shorter or flatter than they used to
- **Chips and cracks:** in your teeth or fillings, without an obvious reason
- **Sensitive teeth:** from worn enamel
- **A sore jaw:** especially when you wake up
- **Morning headaches:** often around the temples
- **Jaw clicking or tightness:** or difficulty opening wide
- **Tired jaw muscles:** that feel tight or ache
- **Ridges on your tongue or cheek:** from pressing them against your teeth
- **A partner or family member hearing it:** grinding can be loud

Grinding is often linked to stress, poor sleep, caffeine, alcohol and smoking. It can also be linked to sleep problems such as snoring or sleep apnoea. If you snore heavily or feel very tired during the day, mention it, as a sleep check with your doctor may be worthwhile.

We often spot signs of grinding at your [dental exam](/services/dental-exam) before you notice anything yourself.`,
        ar: `لأن الصرير يحدث عادةً أثناء النوم، فقد لا تكتشفه إلا من آثاره. ومن العلامات الشائعة:

- **أسنان متآكلة أو مسطحة:** حواف تبدو أقصر أو أكثر تسطحاً مما كانت
- **الكسور والتشققات:** في أسنانك أو حشواتك دون سبب واضح
- **حساسية الأسنان:** بسبب تآكل المينا
- **ألم في الفك:** خاصة عند الاستيقاظ
- **صداع الصباح:** غالباً حول الصدغين
- **طقطقة الفك أو تيبسه:** أو صعوبة فتح الفم بالكامل
- **إرهاق عضلات الفك:** التي تشعر بشدها أو ألمها
- **خطوط على لسانك أو خدك:** بسبب ضغطهما على أسنانك
- **سماع شريكك أو أحد أفراد العائلة له:** فالصرير قد يكون مسموعاً

يرتبط الصرير غالباً بالتوتر وقلة النوم والكافيين والتدخين. وقد يرتبط أيضاً بمشكلات النوم مثل الشخير أو انقطاع النفس أثناء النوم. فإذا كنت تشخر بشدة أو تشعر بتعب كبير خلال النهار، فاذكر ذلك، فقد يكون من المفيد إجراء فحص للنوم لدى طبيبك.

غالباً ما نلاحظ علامات الصرير في [فحص الأسنان](/services/dental-exam) قبل أن تلاحظ أنت أي شيء.`,
      },
    },
    {
      heading: {
        en: "Who night guards are for",
        ar: "لمن يناسب الواقي الليلي",
      },
      body: {
        en: `**Adults who grind or clench:** the most common reason for a night guard. It protects your teeth and helps ease jaw tension.

**People with crowns, veneers or implants:** grinding can chip porcelain and overload implants. A guard protects your investment. If you've had [porcelain veneers](/services/porcelain-veneers) or a [Hollywood smile](/services/hollywood-smile), a night guard is often part of your aftercare.

**People with jaw pain:** a guard can help some people with jaw muscle pain linked to clenching. It's one part of managing jaw problems, alongside other advice.

**People with worn teeth:** a guard can slow down further wear while we plan any repairs.

**Teens:** some teens grind, especially during stressful periods. We'll check whether a guard is needed, as teeth are still settling.

**Children:** grinding is common in young children and often stops on its own as adult teeth come through. Night guards aren't usually needed for children, but we'll keep an eye on it. See [pediatric dentistry](/services/pediatric-dentistry).

If you play contact sports, you'll need a separate sports mouthguard, which is thicker and designed to absorb impact. We can make that for you too.`,
        ar: `**البالغون الذين يصرون على أسنانهم أو يضغطون عليها:** السبب الأكثر شيوعاً لاستخدام الواقي الليلي. فهو يحمي أسنانك ويساعد على تخفيف توتر الفك.

**من لديهم تيجان أو قشور أو زرعات:** قد يكسر الصرير البورسلين ويحمّل الزرعات أكثر من طاقتها، والواقي يحمي ما استثمرت فيه. وإذا خضعت لـ[قشور البورسلين](/services/porcelain-veneers) أو [ابتسامة هوليود](/services/hollywood-smile)، فغالباً ما يكون الواقي الليلي جزءاً من العناية بعد العلاج.

**من يعانون من ألم الفك:** قد يساعد الواقي بعض الناس الذين يعانون من ألم في عضلات الفك مرتبط بالضغط على الأسنان. وهو جزء من التعامل مع مشكلات الفك، إلى جانب نصائح أخرى.

**من لديهم أسنان متآكلة:** يمكن للواقي أن يبطئ مزيداً من التآكل بينما نخطط لأي إصلاحات.

**المراهقون:** يصر بعض المراهقين على أسنانهم، خاصة في فترات التوتر. وسنتحقق مما إذا كانوا يحتاجون إلى واقٍ، لأن أسنانهم ما زالت تستقر.

**الأطفال:** الصرير شائع لدى الأطفال الصغار، وغالباً ما يتوقف من تلقاء نفسه مع ظهور الأسنان الدائمة. ولا يحتاج الأطفال عادةً إلى واقٍ ليلي، لكننا سنتابع الأمر. اطلع على [طب أسنان الأطفال](/services/pediatric-dentistry).

إذا كنت تمارس رياضات فيها احتكاك، فستحتاج إلى واقي فم رياضي منفصل، أكثر سماكة ومصمم لامتصاص الصدمات، ويمكننا صنعه لك أيضاً.`,
      },
    },
    {
      heading: {
        en: "Types of night guard",
        ar: "أنواع الواقي الليلي",
      },
      body: {
        en: `**Hard acrylic guard:** a rigid, clear guard that's very durable. It's the usual choice for heavy grinders, since it resists wear well and can be adjusted to balance your bite.

**Dual-laminate guard:** soft on the inside for comfort against your teeth, hard on the outside to stand up to grinding. A good middle ground for many people.

**Soft guard:** made from a softer, flexible material. Comfortable for light clenching, but heavy grinders tend to chew through soft guards quickly, and for some people a soft guard can encourage more chewing.

**Upper or lower:** most guards are made for the upper teeth. A lower guard can suit people who find an upper guard triggers gagging, or who have specific bite needs.

**Shop-bought "boil and bite" guards:** these are cheaper, but they're bulky, don't fit as closely and can shift during sleep. A poorly fitting guard can even change how your teeth meet over time. A custom guard is thinner and sits more securely.

We'll recommend the type that suits how heavily you grind and any dental work you have.`,
        ar: `**الواقي الأكريليكي الصلب:** واقٍ صلب شفاف متين جداً. وهو الخيار المعتاد لمن يصرون على أسنانهم بشدة، لأنه يقاوم التآكل جيداً ويمكن تعديله لموازنة العضّة.

**الواقي ثنائي الطبقة:** ناعم من الداخل لراحة الأسنان، وصلب من الخارج ليتحمل الصرير. حل وسط جيد لكثير من الناس.

**الواقي الناعم:** مصنوع من مادة أكثر ليونة ومرونة. مريح للضغط الخفيف على الأسنان، لكن من يصرون بشدة يمضغون الواقي الناعم ويتلفونه سريعاً، وقد يشجع لدى بعض الناس على مزيد من المضغ.

**علوي أو سفلي:** تُصنع معظم الواقيات للأسنان العلوية. وقد يناسب الواقي السفلي من يشعرون بالغثيان من الواقي العلوي، أو من لديهم احتياجات خاصة في العضّة.

**الواقيات الجاهزة من المتاجر:** أرخص، لكنها كبيرة الحجم ولا تلائم الأسنان بدقة وقد تتحرك أثناء النوم. وقد يغير الواقي غير الملائم طريقة التقاء أسنانك مع الوقت. أما الواقي المخصص فهو أرق وأكثر ثباتاً.

سنوصي بالنوع المناسب لشدة الصرير لديك وأي ترميمات في أسنانك.`,
      },
    },
    {
      heading: {
        en: "How it works at Zaytoon",
        ar: "الخطوات في زيتون",
      },
      body: {
        en: `Here's the usual process:

- **Assessment:** we check your teeth for wear, cracks and chips, look at your jaw muscles and joints, and ask about symptoms like headaches or jaw pain.
- **Scan:** a quick digital scan with our intraoral scanner, plus a record of how your teeth meet. No messy impression trays.
- **Making the guard:** your guard is designed from the scan. Where possible, models are produced in our [3D printing lab](/technology/3d-printing-lab), which helps with fit and speed.
- **Fitting:** we check the guard fits snugly, feels comfortable and lets your teeth meet evenly when you bite on it. We adjust it if needed.
- **Instructions:** we show you how to put it in, take it out and clean it.
- **Review:** a follow-up visit after a few weeks to check how it's working and adjust the bite if needed.

Most guards are ready within a short time of your scan, and fitting takes about 20 to 30 minutes. If you have jaw pain, we may suggest other steps alongside the guard, such as jaw exercises or changes to daily habits.`,
        ar: `هذه هي الخطوات المعتادة:

- **التقييم:** نفحص أسنانك بحثاً عن التآكل والشروخ والكسور، وننظر إلى عضلات فكك ومفاصله، ونسألك عن أعراض مثل الصداع أو ألم الفك.
- **المسح:** مسح رقمي سريع بالماسح الفموي، مع تسجيل طريقة التقاء أسنانك، دون قوالب طبعات مزعجة.
- **صنع الواقي:** يُصمم الواقي من المسح. وحيثما أمكن، تُنتج النماذج في [مختبر الطباعة ثلاثية الأبعاد](/technology/3d-printing-lab) لدينا، مما يساعد على دقة الملاءمة وسرعة التجهيز.
- **التركيب:** نتحقق من أن الواقي يلائم أسنانك بإحكام، ومريح، ويتيح لأسنانك أن تلتقي بتوازن عند العض عليه، ونعدّله عند الحاجة.
- **التعليمات:** نعلمك طريقة وضعه وخلعه وتنظيفه.
- **المراجعة:** زيارة متابعة بعد بضعة أسابيع للتحقق من فعاليته وتعديل العضّة عند الحاجة.

تكون معظم الواقيات جاهزة خلال فترة قصيرة من المسح، ويستغرق التركيب نحو ٢٠ إلى ٣٠ دقيقة. وإذا كنت تعاني من ألم في الفك، فقد نقترح خطوات أخرى إلى جانب الواقي، مثل تمارين الفك أو تغييرات في العادات اليومية.`,
      },
    },
    {
      heading: {
        en: "Caring for your guard, and why Zaytoon",
        ar: "العناية بالواقي، ولماذا زيتون",
      },
      body: {
        en: `It can take a few nights to get used to sleeping with a guard. You might notice more saliva at first, or feel your teeth are slightly different when you take it out in the morning. Both usually settle within a week or two.

To keep your guard clean and working:

- Rinse it in cool water every morning and brush it gently with a soft brush
- Don't use hot water, which can warp it
- Avoid toothpaste on clear guards, as it can scratch them
- Let it dry, then store it in its case
- Keep it away from pets, who love to chew them
- Bring it to your check-ups so we can look for wear or cracks

Guards wear down over time, especially for heavy grinders. If yours has holes, cracks or no longer fits snugly, it's time for a new one.

A few habits can also help reduce grinding: cutting back on caffeine, especially in the afternoon and evening, avoiding alcohol close to bedtime, managing stress, and noticing if you clench during the day.

Patients choose Zaytoon for night guards because each one is made from a precise scan, checked for an even bite, and reviewed at your visits. It's a small step that protects your teeth and any work you've had done.

Waking with a sore jaw or worn teeth? Book a check and we'll see if a night guard can help.`,
        ar: `قد تحتاج إلى بضع ليالٍ لتعتاد على النوم بالواقي. وقد تلاحظ زيادة في اللعاب في البداية، أو تشعر بأن أسنانك مختلفة قليلاً عند خلعه صباحاً. ويزول الأمران عادةً خلال أسبوع أو أسبوعين.

للحفاظ على نظافة الواقي وفعاليته:

- اشطفه بماء بارد كل صباح ونظّفه بلطف بفرشاة ناعمة
- لا تستخدم الماء الساخن، فقد يشوهه
- تجنب استخدام المعجون على الواقيات الشفافة، فقد يخدشها
- اتركه يجف ثم احفظه في علبته
- أبعده عن الحيوانات الأليفة، فهي تحب مضغه
- أحضره معك في الفحوصات حتى نتحقق من التآكل أو الشروخ

تتآكل الواقيات مع الوقت، خاصة لدى من يصرون على أسنانهم بشدة. فإذا ظهرت فيه ثقوب أو شروخ أو لم يعد يلائم أسنانك بإحكام، فقد حان وقت واقٍ جديد.

بعض العادات قد تساعد أيضاً على تقليل الصرير: التقليل من الكافيين، خاصة بعد الظهر وفي المساء، والتعامل مع التوتر، والانتباه إذا كنت تضغط على أسنانك أثناء النهار.

يختار المرضى زيتون للواقيات الليلية لأن كل واقٍ يُصنع من مسح دقيق، ونتحقق من توازن العضّة عليه، ونراجعه في زياراتك. إنها خطوة صغيرة تحمي أسنانك وأي علاج أجريته.

تستيقظ مع ألم في الفك أو أسنان متآكلة؟ احجز فحصاً وسنرى إن كان الواقي الليلي يمكن أن يساعدك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Will a night guard stop me grinding?", ar: "هل سيوقف الواقي الليلي صرير أسناني؟" },
      answer: {
        en: "Not usually. It protects your teeth from the damage grinding causes, and can ease jaw tension. Reducing stress, caffeine and alcohol may help with the habit itself.",
        ar: "ليس عادةً. فهو يحمي أسنانك من الضرر الذي يسببه الصرير، وقد يخفف توتر الفك. أما العادة نفسها فقد يساعد في تقليلها تخفيف التوتر والكافيين.",
      },
    },
    {
      question: { en: "Is it uncomfortable to sleep in?", ar: "هل النوم بالواقي غير مريح؟" },
      answer: {
        en: "It may feel strange for a few nights. A custom guard is thin and fits closely, so most people get used to it within a week or two.",
        ar: "قد تشعر بغرابته لبضع ليالٍ. لكن الواقي المخصص رقيق ويلائم الأسنان بدقة، فيعتاد عليه معظم الناس خلال أسبوع أو أسبوعين.",
      },
    },
    {
      question: { en: "Can I use a shop-bought guard instead?", ar: "هل يمكنني استخدام واقٍ جاهز من المتجر بدلاً منه؟" },
      answer: {
        en: "They're cheaper, but bulkier and less stable, and a poor fit can affect your bite over time. A custom guard is more comfortable and protects your teeth better.",
        ar: "هي أرخص، لكنها أكبر حجماً وأقل ثباتاً، وقد يؤثر عدم ملاءمتها على عضتك مع الوقت. أما الواقي المخصص فهو أكثر راحة ويحمي أسنانك بشكل أفضل.",
      },
    },
    {
      question: { en: "How long does a night guard last?", ar: "كم يدوم الواقي الليلي؟" },
      answer: {
        en: "It depends on how heavily you grind and the type of guard. We'll check it at your visits and let you know when it needs replacing.",
        ar: "يعتمد ذلك على شدة الصرير لديك ونوع الواقي. سنفحصه في زياراتك ونخبرك عندما يحتاج إلى استبدال.",
      },
    },
    {
      question: { en: "How much does a night guard cost?", ar: "كم تكلفة الواقي الليلي؟" },
      answer: {
        en: "It depends on the type of guard. We'll give you the price at your assessment before anything is made.",
        ar: "تعتمد التكلفة على نوع الواقي. سنعطيك السعر في التقييم قبل صنع أي شيء.",
      },
    },
  ],
};
