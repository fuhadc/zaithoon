import type { LongFormContent } from "./types";

/**
 * Long-form content for the Dental Implants service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const dentalImplantsContent: LongFormContent = {
  summary: {
    en: "A dental implant replaces a missing tooth from the root up, so it feels and works much like the tooth you lost. We plan every implant from a 3D scan of your jaw and only place one when the bone and gums are ready for it. Most cases take 3 to 6 months from placement to the final crown.",
    ar: "تعوّض زراعة الأسنان السن المفقودة بدءاً من الجذر، فتشعر بها وتستخدمها كأنها سنك الطبيعية تقريباً. نخطط لكل زراعة بناءً على تصوير ثلاثي الأبعاد للفك، ولا نضعها إلا عندما يكون العظم واللثة جاهزين. تستغرق معظم الحالات من ٣ إلى ٦ أشهر بين وضع الزرعة وتركيب التاج النهائي.",
  },
  facts: [
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "3 to 6 months", ar: "من ٣ إلى ٦ أشهر" },
    },
    {
      label: { en: "Planning", ar: "التخطيط" },
      value: { en: "3D CBCT scan", ar: "تصوير مقطعي ثلاثي الأبعاد" },
    },
    {
      label: { en: "Options", ar: "الخيارات" },
      value: {
        en: "Single tooth, bridge or full arch",
        ar: "سن واحدة، جسر أو فك كامل",
      },
    },
    {
      label: { en: "Anaesthetic", ar: "التخدير" },
      value: { en: "Local, you stay awake", ar: "موضعي، وتبقى مستيقظاً" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What a dental implant is",
        ar: "ما هي زراعة الأسنان",
      },
      body: {
        en: `A dental implant is a small titanium post that sits in your jawbone where a tooth root used to be. Once it has bonded with the bone, we fix a crown on top. From the outside you see a normal tooth. Underneath, it's anchored the way a natural tooth is.

That anchor is what makes implants different from other options. A bridge leans on the teeth either side of the gap, and a denture rests on your gums. An implant stands on its own, so the teeth next to it are left alone and nothing moves when you eat.

It also helps the bone. When a tooth is lost, the bone that held it starts to shrink because it's no longer being used. An implant puts chewing pressure back into that bone, which helps keep its shape over time.

At Zaytoon, our dentists plan each implant from a 3D scan so we know exactly how much bone there is, where the nerves and sinuses sit, and which angle gives the crown the best support.`,
        ar: `زرعة الأسنان دعامة صغيرة من التيتانيوم توضع في عظم الفك مكان جذر السن المفقودة. بعد أن تلتحم بالعظم نثبّت فوقها تاجاً. من الخارج ترى سناً عادية، ومن الداخل تكون مثبتة بالطريقة التي تثبت بها السن الطبيعية.

هذا التثبيت هو ما يميز الزراعة عن الخيارات الأخرى. فالجسر يعتمد على الأسنان المجاورة للفراغ، وطقم الأسنان يستند إلى اللثة. أما الزرعة فتقف وحدها، فلا تمس الأسنان المجاورة ولا تتحرك أثناء الأكل.

كما أنها تفيد العظم. عند فقدان السن يبدأ العظم الذي كان يحملها بالانكماش لأنه لم يعد يُستخدم. تعيد الزرعة ضغط المضغ إلى هذا العظم، مما يساعد على الحفاظ على شكله مع الوقت.

في زيتون يخطط أطباؤنا لكل زرعة بناءً على تصوير ثلاثي الأبعاد، فنعرف بدقة كمية العظم المتوفرة، ومكان الأعصاب والجيوب الأنفية، والزاوية التي تمنح التاج أفضل دعم.`,
      },
    },
    {
      heading: {
        en: "Why a missing tooth matters",
        ar: "لماذا لا يجب إهمال السن المفقودة",
      },
      body: {
        en: `A single gap can seem like a small thing, especially at the back where nobody sees it. Over months and years it tends to cause knock-on problems:

- **Teeth drift:** the teeth next to the gap slowly tip into the space, and the tooth above or below can grow down into it. That changes your bite and makes those teeth harder to clean.
- **Bone loss:** without a root to support, the jawbone in that spot shrinks. The longer you wait, the more likely you'll need a bone graft before an implant.
- **Uneven chewing:** people start chewing on the other side without thinking about it, which puts extra load on those teeth and the jaw joint.
- **Changes to your face:** when several teeth are missing, lost bone can make the cheeks and lips look sunken.

You might be a good candidate for an implant if you:

- Have one or more missing teeth
- Have a tooth that can't be saved and needs to come out
- Wear a denture that slips, rubs or makes eating awkward
- Have a bridge that's failing and want something that doesn't rely on other teeth

Not sure if a tooth can be saved? Come in for an assessment. Sometimes a [root canal treatment](/services/root-canal-treatment) or a crown is the better first step, and we'll tell you if that's the case.`,
        ar: `قد يبدو فراغ سن واحدة أمراً بسيطاً، خاصة في الخلف حيث لا يراه أحد. لكنه مع الأشهر والسنوات يسبب مشكلات متتالية:

- **تحرك الأسنان:** تميل الأسنان المجاورة ببطء نحو الفراغ، وقد تنمو السن المقابلة في الفك الآخر باتجاهه. هذا يغير عضتك ويجعل تنظيف تلك الأسنان أصعب.
- **فقدان العظم:** في غياب جذر يدعمه، ينكمش عظم الفك في ذلك المكان. وكلما طال الانتظار زادت احتمالية حاجتك إلى ترقيع عظمي قبل الزراعة.
- **مضغ غير متوازن:** يبدأ الشخص بالمضغ على الجهة الأخرى دون أن ينتبه، فيزيد الحمل على تلك الأسنان وعلى مفصل الفك.
- **تغيرات في ملامح الوجه:** عند فقدان عدة أسنان، قد يجعل فقدان العظم الخدين والشفتين تبدو غائرة.

قد تكون الزراعة مناسبة لك إذا كنت:

- فقدت سناً واحدة أو أكثر
- لديك سن لا يمكن إنقاذها وتحتاج إلى خلعها
- ترتدي طقم أسنان ينزلق أو يحتك أو يجعل الأكل صعباً
- لديك جسر بدأ يفشل وتريد بديلاً لا يعتمد على أسنان أخرى

لست متأكداً إن كان يمكن إنقاذ السن؟ تعال للتقييم. أحياناً يكون [علاج العصب](/services/root-canal-treatment) أو التاج خطوة أولى أفضل، وسنخبرك بذلك إن كان هو الحال.`,
      },
    },
    {
      heading: {
        en: "Who implants are for",
        ar: "لمن تناسب زراعة الأسنان",
      },
      body: {
        en: `Most adults who are missing teeth can have implants. What matters is the health of your mouth and your body, not your age.

**Your jaw needs to have finished growing.** For most people that's by the late teens or early twenties. Before then, an implant can end up sitting too high as the jaw keeps developing, so we use a temporary option until the time is right.

**Healthy gums come first.** Gum disease is one of the main reasons implants fail. If your gums need care, we'll treat them first with [gum disease treatment](/services/gum-disease-treatment) and place the implant once they're stable.

**Enough bone, or a plan to build it.** The 3D scan shows us how much bone there is. If it's thin, a bone graft or sinus lift can often add what's needed. This adds healing time, and we'll explain it before you decide.

A few things need a closer look but don't always rule implants out:

- **Smoking:** it slows healing and raises the risk of problems. Cutting down or stopping around treatment makes a real difference.
- **Diabetes:** well-controlled diabetes is usually fine. We may ask about your recent readings.
- **Some medicines:** certain bone medicines and blood thinners need planning. Bring a list of what you take to your consultation.

If implants aren't the right fit, we'll talk you through other ways to fill the gap, like [dental bridges](/services/dental-bridges) or [dentures](/services/dentures).`,
        ar: `يمكن لمعظم البالغين الذين فقدوا أسناناً إجراء الزراعة. المهم هو صحة الفم والجسم، وليس العمر.

**يجب أن يكون نمو الفك قد اكتمل.** يحدث ذلك عند معظم الناس في أواخر سن المراهقة أو بداية العشرينيات. قبل ذلك قد ينتهي الأمر بالزرعة في مستوى أعلى من الأسنان المجاورة مع استمرار نمو الفك، لذلك نستخدم حلاً مؤقتاً حتى يحين الوقت المناسب.

**صحة اللثة أولاً.** أمراض اللثة من أهم أسباب فشل الزراعة. إذا كانت لثتك تحتاج إلى رعاية فسنبدأ بـ[علاج أمراض اللثة](/services/gum-disease-treatment)، ثم نضع الزرعة بعد استقرارها.

**عظم كافٍ، أو خطة لبنائه.** يوضح لنا التصوير ثلاثي الأبعاد كمية العظم المتوفرة. إذا كان العظم رقيقاً، يمكن غالباً إضافة ما يلزم بترقيع عظمي أو رفع الجيب الأنفي. هذا يضيف وقتاً للشفاء، وسنشرحه لك قبل أن تقرر.

بعض الحالات تحتاج إلى تقييم أدق، لكنها لا تمنع الزراعة دائماً:

- **التدخين:** يبطئ الشفاء ويزيد احتمال المضاعفات. التقليل منه أو التوقف عنه خلال فترة العلاج يحدث فرقاً واضحاً.
- **السكري:** السكري المنضبط لا يمثل مشكلة عادةً، وقد نسألك عن قراءاتك الأخيرة.
- **بعض الأدوية:** تحتاج بعض أدوية العظام ومميعات الدم إلى تخطيط مسبق. أحضر قائمة بأدويتك إلى الاستشارة.

إذا لم تكن الزراعة الخيار المناسب، فسنشرح لك طرقاً أخرى لتعويض الفراغ مثل [الجسور](/services/dental-bridges) أو [أطقم الأسنان](/services/dentures).`,
      },
    },
    {
      heading: {
        en: "Your implant options",
        ar: "خيارات الزراعة المتاحة",
      },
      body: {
        en: `The right setup depends on how many teeth are missing and where. These are the main options:

**Single implant and crown:** one implant replaces one tooth. It's the most common case, whether the gap is at the front or the back.

**Implant-supported bridge:** when several teeth in a row are missing, two implants can hold a bridge of three or four teeth. You get fewer implants and less surgery than placing one for every tooth.

**Full arch on implants:** if most or all teeth in a jaw are missing, a full set of teeth can be fixed onto four or more implants. See [All-on-4 dental implants](/services/all-on-4-dental-implants) for how that works.

**Implant-retained denture:** a removable denture that clips onto two or more implants. It stays put far better than a standard denture and costs less than a fixed full arch.

**Immediate or delayed placement:** sometimes an implant can go in on the same day a tooth is taken out. Other times it's safer to let the area heal first. The scan and the condition of the bone decide this, and we'll explain our reasoning.

At your consultation we'll show you which of these suit your mouth and what each one involves in time and cost.`,
        ar: `يعتمد الحل المناسب على عدد الأسنان المفقودة ومكانها. هذه الخيارات الرئيسية:

**زرعة واحدة مع تاج:** زرعة واحدة تعوض سناً واحدة. هي الحالة الأكثر شيوعاً، سواء كان الفراغ في الأمام أو الخلف.

**جسر محمول على الزراعة:** عند فقدان عدة أسنان متتالية، يمكن لزرعتين أن تحملا جسراً من ثلاث أو أربع أسنان. بهذا تحتاج إلى عدد أقل من الزرعات وجراحة أقل من وضع زرعة لكل سن.

**فك كامل على الزراعة:** إذا فُقدت معظم أسنان الفك أو كلها، يمكن تثبيت طقم كامل على أربع زرعات أو أكثر. اطلع على [زراعة All-on-4](/services/all-on-4-dental-implants) لمعرفة طريقة ذلك.

**طقم أسنان مثبت على الزراعة:** طقم متحرك يُثبّت على زرعتين أو أكثر. يبقى في مكانه أفضل بكثير من الطقم العادي، وتكلفته أقل من الفك الكامل الثابت.

**الزراعة الفورية أو المؤجلة:** أحياناً يمكن وضع الزرعة في يوم خلع السن نفسه، وأحياناً يكون الأكثر أماناً ترك المكان يلتئم أولاً. يحدد التصوير وحالة العظم ذلك، وسنشرح لك سبب اختيارنا.

في الاستشارة سنوضح لك أي هذه الخيارات يناسب فمك، وما يتطلبه كل منها من وقت وتكلفة.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Implant treatment happens in stages, with healing time in between. Here's the usual path:

- **Consultation and 3D scan:** we examine your mouth and take a [CBCT 3D scan](/technology/cbct-3d-imaging) of your jaw. This shows the bone in three dimensions so we can plan the implant's size, position and angle before any surgery.
- **Your plan and price:** we go through the options, the timeline and the full cost, including any grafting. You decide when you're ready.
- **Preparing the area:** if a tooth needs to come out, or bone needs to be added, this happens first.
- **Placing the implant:** done under local anaesthetic, so the area is numb and you're awake. A single implant usually takes about an hour. Most people say it felt easier than they expected.
- **Healing:** the implant bonds with the bone over roughly 2 to 4 months. You can have a temporary tooth during this time if the gap shows.
- **Fitting the crown:** we take a digital scan and make a crown shaped and shaded to match your other teeth, then fix it in place.

From start to finish, most single implants take 3 to 6 months. Grafting, an extraction or a full arch can make it longer. We'll give you a realistic timeline at the start, and you'll see us for short check-ups along the way.`,
        ar: `تتم الزراعة على مراحل، بينها فترات للشفاء. هذا هو المسار المعتاد:

- **الاستشارة والتصوير ثلاثي الأبعاد:** نفحص فمك ونأخذ [تصويراً مقطعياً ثلاثي الأبعاد](/technology/cbct-3d-imaging) للفك. يُظهر هذا العظم بأبعاده الثلاثة، فنخطط لحجم الزرعة وموضعها وزاويتها قبل أي جراحة.
- **خطتك وتكلفتها:** نراجع معك الخيارات والمدة والتكلفة الكاملة، بما فيها أي ترقيع عظمي. وتقرر أنت متى تكون مستعداً.
- **تجهيز المكان:** إذا كانت هناك سن تحتاج إلى خلع أو عظم يحتاج إلى إضافة، يتم ذلك أولاً.
- **وضع الزرعة:** يتم تحت التخدير الموضعي، فتكون المنطقة مخدرة وأنت مستيقظ. تستغرق الزرعة الواحدة عادةً نحو ساعة، ويقول معظم المرضى إنها كانت أسهل مما توقعوا.
- **الشفاء:** تلتحم الزرعة بالعظم خلال شهرين إلى أربعة أشهر تقريباً. يمكنك الحصول على سن مؤقتة خلال هذه الفترة إذا كان الفراغ ظاهراً.
- **تركيب التاج:** نأخذ مسحاً رقمياً ونصنع تاجاً بشكل ولون يطابقان أسنانك الأخرى، ثم نثبته في مكانه.

تستغرق معظم حالات الزرعة الواحدة من البداية إلى النهاية من ٣ إلى ٦ أشهر. قد يطيل الترقيع أو الخلع أو الفك الكامل المدة. سنعطيك جدولاً زمنياً واقعياً منذ البداية، وستزورنا لمراجعات قصيرة خلال الطريق.`,
      },
    },
    {
      heading: {
        en: "Aftercare, and why patients choose Zaytoon",
        ar: "العناية بعد الزراعة، ولماذا يختارنا المرضى",
      },
      body: {
        en: `For the first few days after placement, expect some swelling and tenderness. Cold packs, soft food and the pain relief we recommend usually handle it well. Avoid smoking and very hot drinks while the area heals, and follow the rinsing instructions we give you.

Once the crown is on, you look after an implant much like a natural tooth:

- Brush twice a day and clean between your teeth, including around the implant
- Use interdental brushes if we recommend them for your bridge or full arch
- Keep your regular check-ups and cleanings so we can check the gum and bone around it
- Wear a night guard if you grind your teeth, to protect the crown

An implant can't get decay, but the gum around it can still get infected if plaque builds up. Good cleaning is the single biggest thing you can do to keep it healthy for the long term.

Patients come to us because we plan properly before we place anything. Every implant is mapped on a 3D scan in our clinic, you get a clear plan and price up front, and our dentists will tell you honestly if an implant isn't your best option.

Missing a tooth, or worried about one that's failing? Book a consultation and we'll go through your options together.`,
        ar: `في الأيام الأولى بعد وضع الزرعة، توقّع بعض التورم والألم الخفيف. الكمادات الباردة والأطعمة الطرية والمسكن الذي نوصي به تكفي عادةً. تجنب التدخين والمشروبات الساخنة جداً خلال فترة الشفاء، واتبع تعليمات المضمضة التي نعطيك إياها.

بعد تركيب التاج، تعتني بالزرعة كما تعتني بسنك الطبيعية تقريباً:

- نظّف أسنانك مرتين يومياً ونظّف ما بينها، بما في ذلك حول الزرعة
- استخدم فرشاة ما بين الأسنان إذا أوصيناك بها للجسر أو الفك الكامل
- التزم بالفحوصات والتنظيف الدوري حتى نتابع اللثة والعظم حول الزرعة
- ارتدِ واقي الأسنان الليلي إذا كنت تصر على أسنانك، لحماية التاج

الزرعة لا تتسوس، لكن اللثة حولها قد تلتهب إذا تراكمت البلاك. التنظيف الجيد هو أهم ما يمكنك فعله للحفاظ عليها على المدى الطويل.

يختارنا المرضى لأننا نخطط جيداً قبل أن نضع أي شيء. تُخطط كل زرعة على تصوير ثلاثي الأبعاد داخل عيادتنا، وتحصل على خطة وسعر واضحين منذ البداية، وسيخبرك أطباؤنا بصراحة إن لم تكن الزراعة الخيار الأفضل لك.

فقدت سناً، أو قلق من سن بدأت تضعف؟ احجز استشارتك وسنراجع خياراتك معاً.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Does getting an implant hurt?", ar: "هل الزراعة مؤلمة؟" },
      answer: {
        en: "The area is numbed, so you shouldn't feel pain during the procedure, only some pressure. Afterwards most people have a few days of soreness and swelling that regular pain relief handles well.",
        ar: "تكون المنطقة مخدرة، فلا يُفترض أن تشعر بألم أثناء الإجراء، بل ببعض الضغط فقط. بعدها يشعر معظم المرضى بألم وتورم خفيفين لبضعة أيام، ويكفي المسكن العادي للتعامل معهما.",
      },
    },
    {
      question: { en: "How long do dental implants last?", ar: "كم تدوم زراعة الأسنان؟" },
      answer: {
        en: "With good cleaning and regular check-ups, implants usually last many years. The crown on top may need replacing at some point because of normal wear, which is a simpler job than replacing the implant.",
        ar: "مع التنظيف الجيد والمراجعات الدورية تدوم الزراعة عادةً سنوات طويلة. قد يحتاج التاج فوقها إلى تغيير في وقت ما بسبب الاستهلاك الطبيعي، وهذا أبسط بكثير من تغيير الزرعة نفسها.",
      },
    },
    {
      question: { en: "Am I too old for implants?", ar: "هل أنا كبير في السن على الزراعة؟" },
      answer: {
        en: "There's no upper age limit. What matters is your general health, your gums and the bone in your jaw. We'll check all of that at your consultation.",
        ar: "لا يوجد حد أعلى للعمر. المهم هو صحتك العامة وحالة لثتك وعظم فكك، وسنتحقق من كل ذلك في الاستشارة.",
      },
    },
    {
      question: { en: "Will I be without a tooth while it heals?", ar: "هل سأبقى دون سن خلال فترة الشفاء؟" },
      answer: {
        en: "Not if the gap shows. We can give you a temporary tooth while the implant bonds with the bone, so you can smile and talk normally.",
        ar: "ليس إذا كان الفراغ ظاهراً. يمكننا تركيب سن مؤقتة أثناء التحام الزرعة بالعظم، حتى تبتسم وتتحدث بشكل طبيعي.",
      },
    },
    {
      question: { en: "How much does a dental implant cost?", ar: "كم تكلفة زراعة الأسنان؟" },
      answer: {
        en: "It depends on how many implants you need, the type of crown or bridge, and whether you need a bone graft. You'll get a full price in your treatment plan before anything starts.",
        ar: "تعتمد التكلفة على عدد الزرعات ونوع التاج أو الجسر، وما إذا كنت تحتاج إلى ترقيع عظمي. ستحصل على السعر الكامل ضمن خطة العلاج قبل أن نبدأ أي شيء.",
      },
    },
  ],
};
