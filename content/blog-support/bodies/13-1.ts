import type { BlogBlock } from "@/content/blog-bodies";

// Article 13.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Myopia tends to progress until the late teens or early twenties. Genetics, long hours of near work and limited outdoor time influence how fast it rises. Regular checks, daily outdoor play and, where suitable, myopia control treatments can help slow the increase." },
      ],
    },
    { type: "para", text: "A child's spectacle number usually increases because the eye is still growing. In short-sightedness (myopia), the eyeball becomes slightly longer each year, so a stronger minus lens is needed to see clearly. This is common during school years. Glasses are not causing the change, and a rising number does not mean something has gone wrong with treatment." },
    { type: "heading", text: "Why Does the Number Go Up?" },
    { type: "h3", text: "The Eyeball Is Lengthening" },
    { type: "para", text: "Clear vision depends on the length of the eye matching its focusing power. In myopia, the eye grows too long, so distant images focus in front of the retina. As a general rule, each extra millimetre of eye length adds roughly 2.5 to 3 dioptres of myopia. As children grow, this lengthening continues." },
    { type: "h3", text: "Growth Spurts" },
    { type: "para", text: "Many parents notice bigger changes around growth spurts. Faster body growth often goes along with faster eye growth." },
    { type: "h3", text: "Family History" },
    { type: "para", text: "If parents are short-sighted, their children are more likely to develop myopia early and to see faster increases." },
    { type: "h3", text: "Near Work and Screens" },
    { type: "para", text: "Long periods of reading, homework and handheld devices are linked with myopia progression. See our guide to [screen time, outdoor play and myopia](link:13.4)." },
    { type: "h3", text: "Less Time Outdoors" },
    { type: "para", text: "Children who spend more time in daylight tend to develop myopia less often. Outdoor light appears to help regulate eye growth." },
    { type: "heading", text: "Is It Because My Child Wears Glasses?" },
    { type: "para", text: "No. Glasses correct blur; they do not cause the eye to grow. Not wearing prescribed glasses can cause squinting, headaches and poor school performance without slowing myopia. Deliberately undercorrecting is not recommended." },
    { type: "heading", text: "How Much Increase Is Normal?" },
    { type: "para", text: "There is no single normal value. Some children change very little each year; others need a noticeably stronger prescription annually. Younger children often progress faster than teenagers. Your eye doctor will compare results over time and may also measure axial length, the length of the eyeball, to track growth precisely." },
    { type: "heading", text: "What Can Parents Do?" },
    { type: "item", text: "Book eye checks every 6 to 12 months as advised" },
    { type: "item", text: "Encourage one to two hours of outdoor activity daily" },
    { type: "item", text: "Set short breaks during homework and screen use" },
    { type: "item", text: "Make sure your child wears glasses as prescribed" },
    { type: "item", text: "Ask about myopia control options if progression is fast" },
    { type: "para", text: "Myopia control treatments include [low-dose atropine drops](link:13.2), special myopia control spectacle lenses and [orthokeratology lenses](link:13.3). They do not stop myopia completely, but they may slow the rate of increase in many children." },
    { type: "heading", text: "When to Seek Prompt Care" },
    { type: "para", text: "If your child reports sudden flashes, many new floaters or a shadow across part of their vision, see an eye doctor urgently. Also seek care if vision suddenly worsens in one eye or the eye becomes red and painful." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Rising numbers usually reflect normal eye growth in myopia." },
    { type: "item", text: "Glasses do not make myopia worse." },
    { type: "item", text: "Outdoor time and breaks from near work help." },
    { type: "item", text: "Myopia control may slow progression in suitable children." },
    { type: "item", text: "Regular checks track changes and guide decisions." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "To understand the bigger picture, read our [Myopia in Children guide](link:13.0), or book an eye check for your child at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can my child's spectacle number go down?",
        a: [
          { type: "para", text: "In childhood myopia, the number rarely decreases because the eyeball does not shorten. Small variations between tests can occur due to measurement factors. A true reduction is uncommon. The usual aim is to slow how quickly the number rises, not reverse it." },
        ],
      },
      {
        q: "Does using a phone increase my child's spectacle number?",
        a: [
          { type: "para", text: "Extended handheld screen use adds to near work, which is linked with myopia progression. Screens are one factor among several, including genetics and outdoor time. Encouraging breaks, sensible distance and outdoor play helps balance the effects of device use." },
        ],
      },
      {
        q: "How often should my child's eyes be tested?",
        a: [
          { type: "para", text: "Children who wear glasses for myopia usually benefit from eye checks every 6 to 12 months. Your eye doctor may suggest more frequent visits if myopia is progressing quickly or your child is on a myopia control treatment. Regular checks ensure glasses stay accurate." },
        ],
      },
      {
        q: "Can diet slow down myopia?",
        a: [
          { type: "para", text: "A balanced diet supports overall eye health, but no specific food has been shown to stop myopia from progressing. Outdoor time, breaks from near work and appropriate myopia control treatments have stronger evidence. Diet is best seen as part of general health rather than myopia treatment." },
        ],
      },
      {
        q: "At what age does the number stop increasing?",
        a: [
          { type: "para", text: "For most people, myopia stabilises in the late teens or early twenties, although some continue to change slightly into their mid-twenties. Stability for at least a year is usually required before laser vision correction can be considered in adulthood." },
        ],
      },
      ],
    },
  ];
