import type { LongFormContent } from "./types";

/**
 * Long-form content for the All-on-4 Dental Implants service page.
 * Keep to 6 sections max and 5 FAQs max.
 * Body format: blank line = new paragraph, "- " = bullet, **text** = bold, [text](/path) = link.
 */
export const allOn4DentalImplantsContent: LongFormContent = {
  summary: {
    en: "All-on-4 replaces a full arch of teeth with a fixed bridge held by four implants. It suits people who have lost most of their teeth, or whose remaining teeth can't be saved, and want something that doesn't come out like a denture. Planning starts with a 3D scan, and in many cases you leave with fixed temporary teeth soon after surgery.",
    ar: "تعوّض تقنية All-on-4 أسنان فك كامل بجسر ثابت محمول على أربع زرعات. تناسب من فقدوا معظم أسنانهم، أو من لا يمكن إنقاذ أسنانهم المتبقية، ويريدون حلاً لا يُخلع مثل طقم الأسنان. يبدأ التخطيط بتصوير ثلاثي الأبعاد، وفي كثير من الحالات تغادر بأسنان مؤقتة ثابتة بعد الجراحة بفترة قصيرة.",
  },
  facts: [
    {
      label: { en: "Implants per arch", ar: "عدد الزرعات لكل فك" },
      value: { en: "Usually 4", ar: "عادةً ٤" },
    },
    {
      label: { en: "Treatment time", ar: "مدة العلاج" },
      value: { en: "About 3 to 6 months to final teeth", ar: "نحو ٣ إلى ٦ أشهر حتى الأسنان النهائية" },
    },
    {
      label: { en: "Planning", ar: "التخطيط" },
      value: { en: "3D CBCT scan and guided plan", ar: "تصوير مقطعي ثلاثي الأبعاد وخطة موجهة" },
    },
    {
      label: { en: "Teeth", ar: "الأسنان" },
      value: { en: "Fixed, not removable", ar: "ثابتة وغير متحركة" },
    },
  ],
  sections: [
    {
      heading: {
        en: "What All-on-4 is",
        ar: "ما هي تقنية All-on-4",
      },
      body: {
        en: `All-on-4 is a way of replacing every tooth in the upper or lower jaw with one fixed bridge, supported by four [dental implants](/services/dental-implants). The two front implants sit upright, and the two back implants are usually placed at an angle. That angle lets them use more of the available bone, which often means a bone graft isn't needed.

Once the implants are in, a full set of teeth is screwed onto them. Only your dentist can take it off. You don't remove it at night or use adhesive, and it doesn't move when you eat or talk.

For people who've struggled with loose dentures, or who are facing the loss of their remaining teeth, this can make a big difference to daily life. You can bite into most foods again and smile without worrying about anything slipping.

Some people need five or six implants instead of four, depending on their bone and bite. The idea is the same: a fixed full arch on the fewest implants that will support it safely.`,
        ar: `تقنية All-on-4 طريقة لتعويض جميع أسنان الفك العلوي أو السفلي بجسر واحد ثابت، محمول على أربع [زرعات أسنان](/services/dental-implants). توضع الزرعتان الأماميتان بشكل مستقيم، والخلفيتان عادةً بزاوية مائلة. تتيح هذه الزاوية الاستفادة من قدر أكبر من العظم المتوفر، مما يعني غالباً عدم الحاجة إلى ترقيع عظمي.

بعد وضع الزرعات، يُثبّت عليها طقم كامل من الأسنان بالبراغي، ولا يستطيع إزالته إلا طبيب الأسنان. لا تخلعه ليلاً ولا تحتاج إلى لاصق، ولا يتحرك عند الأكل أو الكلام.

لمن عانوا من أطقم أسنان متحركة، أو من يواجهون فقدان ما تبقى من أسنانهم، يمكن أن يُحدث ذلك فرقاً كبيراً في حياتهم اليومية. فتستطيع قضم معظم الأطعمة من جديد، والابتسام دون القلق من انزلاق شيء.

يحتاج بعض الناس إلى خمس أو ست زرعات بدلاً من أربع، حسب حالة العظم والعضة. والفكرة واحدة: فك كامل ثابت على أقل عدد من الزرعات يمكنه حمله بأمان.`,
      },
    },
    {
      heading: {
        en: "Problems it solves",
        ar: "المشكلات التي تعالجها",
      },
      body: {
        en: `All-on-4 is usually considered when a whole arch is affected, rather than a few teeth. Common situations include:

- **Loose or uncomfortable dentures:** dentures that slip, rub, affect your speech or make eating difficult
- **Many missing teeth:** where replacing each one with its own implant isn't practical
- **Failing teeth:** several teeth that are loose from advanced gum disease, badly decayed or broken
- **Bone loss:** where the jaw has shrunk over time and standard implants would need extensive grafting
- **Repeated dental problems:** a cycle of fillings, root canals and extractions that keeps coming back

Signs it might be worth asking about:

- You avoid certain foods because of your teeth or denture
- You use adhesive every day and still feel your denture move
- Several teeth feel loose or sore when you chew
- You've been told you'll eventually lose your remaining teeth

It's a big decision, and sometimes saving some of your own teeth is possible. Advanced gum problems can often be stabilised with [gum disease treatment](/services/gum-disease-treatment), and we'll always look at that before recommending removal.`,
        ar: `يُنظر عادةً في تقنية All-on-4 عندما يتأثر فك كامل، وليس بضع أسنان فقط. ومن الحالات الشائعة:

- **أطقم أسنان متحركة أو غير مريحة:** أطقم تنزلق أو تحتك أو تؤثر على الكلام أو تجعل الأكل صعباً
- **فقدان أسنان كثيرة:** عندما يكون تعويض كل سن بزرعة خاصة بها غير عملي
- **أسنان متهالكة:** عدة أسنان متخلخلة بسبب أمراض لثة متقدمة، أو متسوسة بشدة، أو مكسورة
- **فقدان العظم:** عندما ينكمش الفك مع الوقت وتحتاج الزراعة التقليدية إلى ترقيع واسع
- **مشكلات متكررة:** سلسلة من الحشوات وعلاجات العصب والخلع لا تنتهي

علامات تستحق السؤال:

- تتجنب بعض الأطعمة بسبب أسنانك أو طقمك
- تستخدم اللاصق يومياً وما زلت تشعر بحركة الطقم
- تشعر بتخلخل أو ألم في عدة أسنان عند المضغ
- قيل لك إنك ستفقد ما تبقى من أسنانك في النهاية

إنه قرار كبير، وأحياناً يمكن إنقاذ بعض أسنانك. غالباً ما يمكن تثبيت مشكلات اللثة المتقدمة بـ[علاج أمراض اللثة](/services/gum-disease-treatment)، ونحن ننظر في ذلك دائماً قبل أن نوصي بالخلع.`,
      },
    },
    {
      heading: {
        en: "Who it's for",
        ar: "لمن تناسب",
      },
      body: {
        en: `All-on-4 is for adults who have lost, or are about to lose, most of the teeth in one or both jaws. Age on its own isn't a barrier. Many patients are in their fifties, sixties and beyond.

What we check before recommending it:

- **Bone:** a [CBCT 3D scan](/technology/cbct-3d-imaging) shows how much bone you have and where. The angled implants help when bone is limited at the back.
- **General health:** conditions like diabetes need to be well controlled. Some medicines, especially certain bone medicines and blood thinners, need careful planning.
- **Smoking:** it raises the risk of implant problems. We'll strongly encourage cutting down or stopping before and after surgery.
- **Gum health:** any infection in the remaining teeth or gums is dealt with as part of the plan.
- **Cleaning:** you'll need to clean under the bridge every day. We'll show you how, and it's important you're able to.

Who it may not suit:

- People with only a few missing teeth, who may do better with single implants or a [dental bridge](/services/dental-bridges)
- People who would prefer a removable option, like an implant-retained or standard [denture](/services/dentures)

We'll go through every option, including the less invasive ones, before you decide.`,
        ar: `تقنية All-on-4 مخصصة للبالغين الذين فقدوا، أو على وشك أن يفقدوا، معظم أسنان أحد الفكين أو كليهما. العمر وحده ليس عائقاً، فكثير من المرضى في الخمسينيات والستينيات وما بعدها.

ما نتحقق منه قبل أن نوصي بها:

- **العظم:** يُظهر [التصوير ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) كمية العظم لديك ومكانها. وتساعد الزرعات المائلة عندما يكون العظم محدوداً في الخلف.
- **الصحة العامة:** يجب أن تكون حالات مثل السكري منضبطة جيداً. وتحتاج بعض الأدوية، خاصة بعض أدوية العظام ومميعات الدم، إلى تخطيط دقيق.
- **التدخين:** يزيد احتمال مشكلات الزراعة، وسنشجعك بقوة على تقليله أو التوقف عنه قبل الجراحة وبعدها.
- **صحة اللثة:** نعالج أي عدوى في الأسنان المتبقية أو اللثة كجزء من الخطة.
- **التنظيف:** ستحتاج إلى التنظيف تحت الجسر يومياً. سنعلمك الطريقة، ومن المهم أن تكون قادراً على ذلك.

قد لا تناسب:

- من فقدوا بضع أسنان فقط، فقد تناسبهم الزرعات المفردة أو [الجسر](/services/dental-bridges) أكثر
- من يفضلون خياراً متحركاً، مثل [طقم الأسنان](/services/dentures) العادي أو المثبت على الزراعة

سنراجع معك كل الخيارات، بما فيها الأقل تدخلاً، قبل أن تقرر.`,
      },
    },
    {
      heading: {
        en: "Treatment options",
        ar: "خيارات العلاج",
      },
      body: {
        en: `Full-arch treatment can be set up in a few ways:

**All-on-4:** four implants support a fixed full arch. The most common approach when the bone allows it.

**All-on-6 or more:** five or six implants for extra support, often in the upper jaw where the bone is softer, or for people with a strong bite.

**Same-day temporary teeth:** when the implants are stable enough on the day of surgery, a fixed temporary bridge can be attached within a short time. You don't leave without teeth. If the implants need longer to settle, we'll use a temporary denture first and explain why.

**Final teeth:** after a few months of healing, the temporary bridge is replaced with a stronger final one, made from materials like zirconia or a reinforced acrylic on a metal frame. We'll explain the look, strength and cost of each.

**Implant-retained denture:** a removable denture that clips onto two to four implants. It's more stable than a standard denture and costs less than a fixed arch, though you take it out to clean.

We'll show you which options fit your bone, your health and your budget, and give you a full written plan.`,
        ar: `يمكن تنفيذ علاج الفك الكامل بعدة طرق:

**All-on-4:** أربع زرعات تحمل فكاً كاملاً ثابتاً. الطريقة الأكثر شيوعاً عندما يسمح العظم بذلك.

**All-on-6 أو أكثر:** خمس أو ست زرعات لدعم إضافي، غالباً في الفك العلوي حيث يكون العظم أكثر ليونة، أو لمن لديهم عضة قوية.

**أسنان مؤقتة في اليوم نفسه:** عندما تكون الزرعات ثابتة بما يكفي يوم الجراحة، يمكن تثبيت جسر مؤقت ثابت خلال فترة قصيرة، فلا تغادر دون أسنان. وإذا احتاجت الزرعات إلى وقت أطول لتستقر، فسنستخدم طقماً مؤقتاً أولاً ونشرح لك السبب.

**الأسنان النهائية:** بعد بضعة أشهر من الشفاء، يُستبدل الجسر المؤقت بجسر نهائي أقوى، مصنوع من مواد مثل الزركونيا أو الأكريليك المقوى على هيكل معدني. سنشرح لك مظهر كل منها وقوته وتكلفته.

**طقم مثبت على الزراعة:** طقم متحرك يُثبّت على زرعتين إلى أربع زرعات. أكثر ثباتاً من الطقم العادي وتكلفته أقل من الفك الثابت، لكنك تخلعه لتنظيفه.

سنوضح لك الخيارات المناسبة لعظمك وصحتك وميزانيتك، ونعطيك خطة مكتوبة كاملة.`,
      },
    },
    {
      heading: {
        en: "How treatment works at Zaytoon",
        ar: "خطوات العلاج في زيتون",
      },
      body: {
        en: `Full-arch treatment is planned carefully, because the planning decides how well the final teeth fit and last.

- **Consultation and records:** we examine your mouth, discuss your health and medicines, and take a [CBCT 3D scan](/technology/cbct-3d-imaging), photos and a digital scan.
- **Digital plan:** our dentists plan each implant's position, angle and length on the 3D scan. Where helpful, a surgical guide made in our [3D printing lab](/technology/3d-printing-lab) transfers that plan to the surgery.
- **Your plan and price:** we go through the full timeline and cost in writing, including temporary and final teeth.
- **Surgery day:** under local anaesthetic, any remaining teeth that can't be saved are removed and the implants are placed. Some patients also choose sedation, which we'll discuss with you.
- **Temporary teeth:** a fixed temporary bridge is attached when the implants allow, often the same day or within a short time.
- **Healing:** the implants bond with the bone over about 3 to 6 months. You'll eat a soft diet at first and come in for check-ups.
- **Final teeth:** we take new scans and fit your permanent bridge, checking your bite, speech and appearance.

From surgery to final teeth usually takes about 3 to 6 months. We'll give you a realistic timeline based on your case.`,
        ar: `يُخطط لعلاج الفك الكامل بعناية، لأن التخطيط هو ما يحدد مدى ملاءمة الأسنان النهائية ودوامها.

- **الاستشارة والسجلات:** نفحص فمك، ونناقش صحتك وأدويتك، ونأخذ [تصويراً ثلاثي الأبعاد CBCT](/technology/cbct-3d-imaging) وصوراً ومسحاً رقمياً.
- **الخطة الرقمية:** يخطط أطباؤنا لموضع كل زرعة وزاويتها وطولها على التصوير ثلاثي الأبعاد. وعند الحاجة، ينقل دليل جراحي يُصنع في [مختبر الطباعة ثلاثية الأبعاد](/technology/3d-printing-lab) هذه الخطة إلى الجراحة.
- **خطتك وتكلفتها:** نراجع معك المدة الكاملة والتكلفة كتابياً، بما فيها الأسنان المؤقتة والنهائية.
- **يوم الجراحة:** تحت التخدير الموضعي، تُخلع أي أسنان متبقية لا يمكن إنقاذها وتوضع الزرعات. ويختار بعض المرضى التهدئة أيضاً، وسنناقش ذلك معك.
- **الأسنان المؤقتة:** يُثبّت جسر مؤقت ثابت عندما تسمح الزرعات بذلك، غالباً في اليوم نفسه أو خلال فترة قصيرة.
- **الشفاء:** تلتحم الزرعات بالعظم خلال ٣ إلى ٦ أشهر تقريباً. ستتناول طعاماً طرياً في البداية وتزورنا للمراجعات.
- **الأسنان النهائية:** نأخذ مسوحاً جديدة ونركّب الجسر الدائم، ونتحقق من عضتك ونطقك ومظهرك.

تستغرق المدة من الجراحة حتى الأسنان النهائية عادةً نحو ٣ إلى ٦ أشهر. وسنعطيك جدولاً زمنياً واقعياً بناءً على حالتك.`,
      },
    },
    {
      heading: {
        en: "Aftercare, and why patients choose Zaytoon",
        ar: "العناية بعد العلاج، ولماذا يختارنا المرضى",
      },
      body: {
        en: `Expect swelling and soreness for the first several days after surgery. Cold packs, rest and the medicines we prescribe help. Stick to a soft diet for the first weeks, avoiding hard, crunchy or chewy food, so the implants can settle without stress.

Long-term care makes the biggest difference to how long your new teeth last:

- Brush the bridge twice a day, including where it meets the gum
- Clean underneath it daily with a water flosser or special floss, as we'll show you
- Come in for regular cleanings and check-ups, usually every few months at first
- Wear a night guard if you grind your teeth
- Avoid smoking, which can lead to bone loss around implants

Every so often, we'll remove the bridge to clean the implants and check the screws. This is a normal part of looking after full-arch implants.

Patients choose Zaytoon because every arch is planned in 3D, the plan and price are clear from the start, and our dentists will look at saving your own teeth before suggesting removal. You'll know what's happening at each stage.

Struggling with your teeth or denture? Book a consultation and we'll talk through your options.`,
        ar: `توقّع تورماً وألماً خلال الأيام الأولى بعد الجراحة. تساعد الكمادات الباردة والراحة والأدوية التي نصفها. التزم بطعام طري في الأسابيع الأولى، وتجنب الأطعمة الصلبة أو المقرمشة أو العلكية، حتى تستقر الزرعات دون ضغط.

العناية طويلة الأمد هي ما يصنع الفرق الأكبر في عمر أسنانك الجديدة:

- نظّف الجسر مرتين يومياً، بما في ذلك مكان التقائه باللثة
- نظّف تحته يومياً بجهاز الخيط المائي أو خيط خاص، كما سنعلمك
- التزم بالتنظيف والفحوصات الدورية، عادةً كل بضعة أشهر في البداية
- ارتدِ واقي الأسنان الليلي إذا كنت تصر على أسنانك
- تجنب التدخين، فقد يؤدي إلى فقدان العظم حول الزرعات

من حين لآخر سنزيل الجسر لتنظيف الزرعات وفحص البراغي، وهذا جزء طبيعي من العناية بزراعة الفك الكامل.

يختار المرضى زيتون لأن كل فك يُخطط له بتقنية ثلاثية الأبعاد، والخطة والسعر واضحان منذ البداية، وينظر أطباؤنا في إنقاذ أسنانك قبل اقتراح خلعها. وستعرف ما يحدث في كل مرحلة.

تعاني من أسنانك أو طقمك؟ احجز استشارتك وسنتحدث عن خياراتك.`,
      },
    },
  ],
  faqs: [
    {
      question: { en: "Will I be without teeth after surgery?", ar: "هل سأبقى دون أسنان بعد الجراحة؟" },
      answer: {
        en: "In most cases, no. If the implants are stable enough, a fixed temporary bridge is attached soon after surgery. If not, you'll have a temporary denture while they heal.",
        ar: "في معظم الحالات لا. إذا كانت الزرعات ثابتة بما يكفي، يُثبّت جسر مؤقت ثابت بعد الجراحة بفترة قصيرة. وإن لم تكن كذلك، فسيكون لديك طقم مؤقت أثناء الشفاء.",
      },
    },
    {
      question: { en: "Can I take All-on-4 teeth out?", ar: "هل يمكنني خلع أسنان All-on-4؟" },
      answer: {
        en: "No, they're fixed to the implants. Only your dentist can remove them, which we do from time to time for a deep clean and check.",
        ar: "لا، فهي مثبتة على الزرعات، ولا يستطيع إزالتها إلا طبيب الأسنان، وهو ما نفعله من حين لآخر للتنظيف العميق والفحص.",
      },
    },
    {
      question: { en: "Is the surgery painful?", ar: "هل الجراحة مؤلمة؟" },
      answer: {
        en: "The area is numbed during surgery, and sedation is available. Afterwards, swelling and soreness are normal for several days and are managed with the medicines we prescribe.",
        ar: "تكون المنطقة مخدرة أثناء الجراحة، والتهدئة متاحة. بعد ذلك يكون التورم والألم طبيعيين لعدة أيام، ونتعامل معهما بالأدوية التي نصفها.",
      },
    },
    {
      question: { en: "Do I need a bone graft?", ar: "هل أحتاج إلى ترقيع عظمي؟" },
      answer: {
        en: "Often not, because the angled back implants make the most of the bone you have. Your 3D scan will show whether a graft is needed in your case.",
        ar: "غالباً لا، لأن الزرعات الخلفية المائلة تستفيد إلى أقصى حد من العظم المتوفر. وسيُظهر التصوير ثلاثي الأبعاد ما إذا كانت حالتك تحتاج إلى ترقيع.",
      },
    },
    {
      question: { en: "How much does All-on-4 cost?", ar: "كم تكلفة All-on-4؟" },
      answer: {
        en: "It depends on the number of implants, any extractions or grafting, and the material of the final teeth. You'll get a full written price before treatment.",
        ar: "تعتمد التكلفة على عدد الزرعات، وأي خلع أو ترقيع، ومادة الأسنان النهائية. ستحصل على سعر مكتوب كامل قبل العلاج.",
      },
    },
  ],
};
