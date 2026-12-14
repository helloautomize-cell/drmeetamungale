import type { BlogBlock } from "@/content/blog-bodies";

// Article 11.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Keep water away from lenses, replace solution every time, change your case every three months, follow your replacement schedule and remove lenses before sleeping. Remove them immediately if your eye becomes red or painful." },
      ],
    },
    { type: "para", text: "The most common contact lens care mistakes are rinsing lenses or cases with tap water, sleeping in lenses not meant for overnight wear, topping up old solution and using the same case for too long. Each of these habits raises the risk of a corneal infection. Most are easy to fix once you know why they matter." },
    { type: "heading", text: "Why Do Small Habits Matter So Much?" },
    { type: "para", text: "The cornea normally defends itself well. A contact lens sits on it for hours, trapping anything on its surface against the eye. If the lens or case carries bacteria, fungi or Acanthamoeba (a microscopic organism found in water and soil), the cornea is exposed for a long stretch. That is how a minor shortcut can turn into a [corneal ulcer](/blog/corneal-ulcer-keratitis-symptoms-treatment/)." },
    { type: "heading", text: "The Most Common Lens Care Mistakes" },
    { type: "h3", text: "1. Using Tap Water" },
    { type: "para", text: "Rinsing lenses or cases with tap, filtered or bottled water is one of the riskiest lens habits. Water is not sterile and can carry Acanthamoeba. Acanthamoeba keratitis is painful and can be slow and difficult to treat. Only use the solution your eye doctor recommends." },
    { type: "h3", text: "2. Sleeping or Napping in Lenses" },
    { type: "para", text: "During sleep, the closed eyelid limits oxygen reaching the cornea. Ordinary lenses reduce it further. This weakens the corneal surface and makes infection more likely. Even short naps count." },
    { type: "h3", text: "3. Topping Up Old Solution" },
    { type: "para", text: "Adding fresh solution to old liquid dilutes its disinfecting power. Empty the case every morning, rinse it with solution, air-dry it upside down and refill it fresh at night." },
    { type: "h3", text: "4. Using an Old Lens Case" },
    { type: "para", text: "Cases develop a thin film called biofilm where microbes can survive cleaning. Replace your case at least every three months, or sooner if it looks cloudy or scratched." },
    { type: "h3", text: "5. Stretching the Replacement Schedule" },
    { type: "para", text: "A monthly lens worn for six weeks has more deposits and less oxygen flow than intended. It may still feel fine, but the cornea pays for it gradually." },
    { type: "h3", text: "6. Showering or Swimming With Lenses" },
    { type: "para", text: "Pool, sea, lake and shower water all carry organisms. If you must swim in lenses, tight goggles help, and daily lenses thrown away afterwards are safer. Ask your eye doctor for specific advice." },
    { type: "h3", text: "7. Skipping the Rub Step" },
    { type: "para", text: "Rubbing a reusable lens gently with solution removes deposits and microbes more effectively than soaking alone." },
    { type: "heading", text: "What Does a Safe Routine Look Like?" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Wash hands with soap and dry them on a clean, lint-free towel."],
        ["Remove one lens, rub it with fresh solution and rinse."],
        ["Place it in a clean case filled with fresh solution."],
        ["Repeat for the other eye."],
        ["In the morning, discard the solution, rinse the case with solution and leave it to air-dry upside down."],
      ],
    },
    { type: "heading", text: "When Should You Worry?" },
    { type: "para", text: "Remove your lenses and see an eye doctor the same day if you have eye pain, increasing redness, light sensitivity, discharge or blurred vision. Take your lenses and case along. Avoid using old or borrowed eye drops before you are examined." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Water and contact lenses should never meet." },
    { type: "item", text: "Never sleep in lenses unless prescribed for it." },
    { type: "item", text: "Use fresh solution every time and replace cases every three months." },
    { type: "item", text: "Follow replacement schedules exactly." },
    { type: "item", text: "A painful red eye in a lens wearer needs same-day care." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Good habits are the backbone of safe lens wear. For more on choosing and fitting lenses, see our [Contact Lenses Guide](link:11.0), or book a lens check with [Mungale Eye Hospital](/contact-us/#book)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is it safe to clean contact lenses with boiled or filtered water?",
        a: [
          { type: "para", text: "No. Boiled, filtered and bottled water are not sterile once exposed to air and containers, and they do not disinfect lenses. Water can also change the shape and fit of soft lenses. Use only the multipurpose or peroxide solution recommended by your eye doctor, and never mix brands without advice." },
        ],
      },
      {
        q: "What should I do if I accidentally slept in my lenses?",
        a: [
          { type: "para", text: "Remove the lenses as soon as you wake, using lubricating drops if they feel stuck. Give your eyes a break by wearing glasses for the day. If you notice redness, pain, blurred vision or light sensitivity that does not settle within a few hours, have your eyes examined the same day." },
        ],
      },
      {
        q: "How often should I replace my contact lens case?",
        a: [
          { type: "para", text: "Replace your lens case at least every three months. Microbes can form a protective biofilm inside cases that resists normal cleaning. Many solution bottles come with a new case, which is a convenient reminder. Replace it sooner if it gets cracked, discoloured or dropped somewhere unclean." },
        ],
      },
      {
        q: "Can I use saline instead of multipurpose solution?",
        a: [
          { type: "para", text: "Plain saline rinses lenses but does not disinfect them. It is not a substitute for cleaning and storage solution for reusable lenses. Some scleral lens wearers use preservative-free saline to fill the lens before insertion, but only as directed by their eye doctor." },
        ],
      },
      {
        q: "Is it safe to wear lenses while swimming?",
        a: [
          { type: "para", text: "Swimming in lenses carries a risk of Acanthamoeba and bacterial infection. If you choose to, wear well-sealed goggles and use daily disposable lenses that you throw away straight after swimming. Prescription swimming goggles are a safer alternative for regular swimmers." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[CDC: Preventing eye infections when wearing contacts](https://www.cdc.gov/contact-lenses/prevention/index.html)" },
  ];
