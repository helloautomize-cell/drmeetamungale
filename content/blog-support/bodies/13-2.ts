import type { BlogBlock } from "@/content/blog-bodies";

// Article 13.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Atropine at very low concentrations has been studied for myopia control for many years. It appears to slow eye growth in many children with few side effects. Results vary from child to child, and treatment usually continues for at least a couple of years with regular eye checks. The evidence is strongest from studies in East Asia, and results in other populations have been more mixed." },
      ],
    },
    { type: "para", text: "Low-dose atropine eye drops are a treatment used to slow the progression of myopia (short-sightedness) in children. They are usually given as one drop in each eye at bedtime. They do not correct vision, so children still need glasses, but in many children they may reduce how quickly the spectacle number increases." },
    { type: "heading", text: "What Is Atropine?" },
    { type: "para", text: "Atropine is a medicine that has long been used in eye care at higher strengths to dilate the pupil and relax focusing muscles. For myopia control, much weaker concentrations are used, commonly in the range of 0.01% to 0.05%. At these low doses, effects on pupil size and near focus are usually small. The exact strength is chosen by the eye doctor for each child." },
    { type: "heading", text: "How Does It Slow Myopia?" },
    { type: "para", text: "The exact mechanism is still being researched. Atropine is thought to act on receptors in the retina and the sclera (the white outer wall of the eye) that influence eye growth. By reducing growth signals, it may slow the lengthening of the eyeball that causes myopia to increase." },
    { type: "heading", text: "Who Might Benefit?" },
    { type: "para", text: "Your eye doctor may consider atropine if:" },
    { type: "item", text: "Your child is in the age range where myopia typically progresses" },
    { type: "item", text: "Myopia has started early" },
    { type: "item", text: "The spectacle number is increasing noticeably year to year" },
    { type: "item", text: "There is a strong family history of myopia" },
    { type: "para", text: "Atropine is not suitable for every child. The decision is made after a full eye examination, often including cycloplegic refraction and axial length measurement." },
    { type: "heading", text: "What Side Effects Can Occur?" },
    { type: "para", text: "At low concentrations, most children tolerate the drops well. Possible side effects include:" },
    { type: "item", text: "Mild sensitivity to bright light" },
    { type: "item", text: "Slight blur when reading, in some children" },
    { type: "item", text: "Mild stinging when the drop goes in" },
    { type: "item", text: "Rarely, allergic reactions around the eyes" },
    { type: "para", text: "Using drops at bedtime helps reduce daytime effects. If a child has noticeable light sensitivity, sunglasses or photochromic lenses can help outdoors." },
    { type: "heading", text: "How Long Is Treatment?" },
    { type: "para", text: "Myopia control is a long-term plan. Treatment often continues for two years or more, and sometimes until myopia naturally stabilises in the teenage years. Stopping too abruptly may lead to some rebound in progression, so changes should be made with the eye doctor's guidance." },
    { type: "heading", text: "What Does Follow-Up Involve?" },
    { type: "para", text: "Regular reviews, usually every six months, check:" },
    { type: "item", text: "Spectacle power" },
    { type: "item", text: "Axial length, where available" },
    { type: "item", text: "Pupil size and near vision comfort" },
    { type: "item", text: "Eye health and any side effects" },
    { type: "para", text: "The doctor uses this information to decide whether atropine is working well, whether the dose needs changing or whether combining it with [myopia control lenses](link:13.3) would help." },
    { type: "heading", text: "Practical Tips for Parents" },
    { type: "item", text: "Give the drop at the same time every night" },
    { type: "item", text: "Wash hands before and after" },
    { type: "item", text: "Ask your child to look up, gently pull down the lower lid and place one drop" },
    { type: "item", text: "Keep the bottle as directed and replace it on time" },
    { type: "item", text: "Continue outdoor time and breaks from near work" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Low-dose atropine may slow myopia progression in children." },
    { type: "item", text: "Glasses are still needed for clear vision." },
    { type: "item", text: "Side effects are usually mild." },
    { type: "item", text: "Treatment is long-term with regular reviews." },
    { type: "item", text: "The decision should follow a full eye examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Atropine is one of several options described in our [Myopia in Children guide](link:13.0). To find out if it suits your child, book a consultation at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Will atropine drops cure my child's myopia?",
        a: [
          { type: "para", text: "No. Atropine does not cure or reverse myopia. It aims to slow how quickly myopia increases. Children still need glasses or contact lenses to see clearly. The goal is to reduce the final level of myopia in adulthood, which may lower long-term eye health risks." },
        ],
      },
      {
        q: "Can I buy low-dose atropine drops without a prescription?",
        a: [
          { type: "para", text: "Low-dose atropine should only be used under the supervision of an eye doctor. The right concentration, monitoring and duration depend on your child's eyes. Higher-strength atropine used for other purposes is not suitable for myopia control and can cause significant blur and light sensitivity." },
        ],
      },
      {
        q: "What happens if my child misses a dose?",
        a: [
          { type: "para", text: "Missing an occasional dose is unlikely to make a significant difference. Simply give the next dose at the usual time. Do not double up. Regular use matters more over the long term, so building a bedtime routine helps children stay consistent." },
        ],
      },
      {
        q: "Can atropine be combined with myopia control glasses?",
        a: [
          { type: "para", text: "Yes. In some children, eye doctors combine low-dose atropine with myopia control spectacle lenses or orthokeratology for added effect. The decision depends on your child's age, rate of progression and response to a single treatment. Your doctor will explain the reasoning." },
        ],
      },
      {
        q: "When can atropine be stopped?",
        a: [
          { type: "para", text: "Atropine is usually continued for at least two years and sometimes until myopia stabilises in the teenage years. Stopping is usually done gradually or under close observation to watch for rebound progression. Your eye doctor will advise when and how to stop." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: Myopia control in children](https://www.aao.org/eye-health/diseases/myopia-control-in-children)" },
  ];
