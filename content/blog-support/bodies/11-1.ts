import type { BlogBlock } from "@/content/blog-bodies";

// Article 11.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Choose daily disposables if you have allergies, wear lenses part-time, travel often or struggle with routines. Choose monthly lenses if you wear lenses every day, are disciplined about cleaning and want a lower yearly cost. Your eye doctor may recommend one over the other based on your tear film and cornea." },
      ],
    },
    { type: "para", text: "Daily disposable lenses are worn once and thrown away. Monthly lenses are cleaned every night and replaced after 30 days. Both are safe when used correctly, but daily lenses remove the cleaning step, which is where many hygiene mistakes happen." },
    { type: "para", text: "The better choice depends on how often you wear lenses, your eye health and how reliably you can keep up a cleaning routine. Yearly soft lenses, once common, are now rarely recommended." },
    { type: "heading", text: "Daily vs Monthly Lenses at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Daily disposable", "Monthly"],
      rows: [
        ["Worn for", "One day, then discarded", "Up to 30 days from opening"],
        ["Nightly cleaning", "Not needed", "Required (rub, rinse, store in fresh solution)"],
        ["Solution and case", "Not needed", "Needed; case replaced regularly"],
        ["Deposit build-up", "Minimal", "Increases through the month"],
        ["Typical fit", "Allergies, part-time wear, children, travel", "Disciplined full-time wearers"],
        ["Yearly cost for full-time wear", "Usually higher", "Usually lower, plus solution"],
      ],
    },
    { type: "heading", text: "How Do Daily, Monthly and Yearly Lenses Differ?" },
    { type: "h3", text: "Daily Disposable Lenses" },
    { type: "para", text: "You open a fresh sterile lens each morning and discard it at night. There is no solution, no case and no deposit build-up. This makes dailies one of the most hygienic soft lens options and a common choice for children, teenagers and people with eye allergies." },
    { type: "h3", text: "Monthly Lenses" },
    { type: "para", text: "Monthly lenses are made to withstand daily handling and cleaning. Each night they are rubbed, rinsed and stored in fresh multipurpose or hydrogen peroxide solution. The 30 days start from the day you open the pack, not the number of days you wore them." },
    { type: "h3", text: "Yearly Lenses" },
    { type: "para", text: "Older conventional soft lenses lasted a year with enzyme cleaning. Over months they collect protein and lipid deposits that can irritate the eye and trigger giant papillary conjunctivitis, an allergic reaction under the eyelid. Most clinics now prefer frequent replacement soft lenses. Rigid gas permeable lenses are different; they are designed to last a year or more." },
    { type: "heading", text: "Which Option Is Safer for Your Eyes?" },
    { type: "para", text: "Lens-related corneal infections are commonly associated with poor hygiene, overnight wear and exposure to water. Daily lenses remove the cleaning and storage steps where many hygiene errors happen, although hand washing and safe wear still matter. That said, a monthly lens wearer who follows every step carefully is still at low risk." },
    { type: "para", text: "The real danger lies in stretching schedules. A monthly lens worn for two months, or a daily lens reused the next day, loses that safety margin. Daily lenses are not designed to be stored and re-worn." },
    { type: "h3", text: "Who Should Lean Towards Daily Lenses?" },
    { type: "item", text: "People with eye allergies or [dry eye](/blog/dry-eye-disease-causes-symptoms-treatment/)" },
    { type: "item", text: "Occasional wearers, such as for sport or functions" },
    { type: "item", text: "Children and first-time wearers" },
    { type: "item", text: "Frequent travellers" },
    { type: "h3", text: "Who Might Prefer Monthly Lenses?" },
    { type: "item", text: "Full-time wearers who want a lower annual cost" },
    { type: "item", text: "People needing toric or multifocal powers not available in daily designs" },
    { type: "item", text: "Wearers comfortable with a nightly routine" },
    { type: "heading", text: "What About Cost?" },
    { type: "para", text: "Daily lenses usually cost more per year for full-time wearers. Monthly lenses look cheaper but add the cost of solution and cases. For people who wear lenses only two or three days a week, dailies are often the more economical choice because unused lenses are not wasted." },
    { type: "heading", text: "When Should You Stop Wearing Lenses and See a Doctor?" },
    { type: "para", text: "Whatever type you choose, remove your lenses and get a same-day check if you have eye pain, persistent redness, light sensitivity or sudden blur. These can be early signs of a [corneal ulcer](/blog/corneal-ulcer-keratitis-symptoms-treatment/)." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Daily lenses are among the most hygienic soft lens options." },
    { type: "item", text: "Monthly lenses suit disciplined full-time wearers." },
    { type: "item", text: "Yearly soft lenses are rarely recommended today." },
    { type: "item", text: "Never stretch a replacement schedule." },
    { type: "item", text: "Your corneal health and lifestyle should guide the choice." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "The right schedule is one part of safe lens wear. Our complete [Contact Lenses Guide](link:11.0) covers fitting, care and safety in detail, and our team at [Mungale Eye Hospital](/contact-us/#book) can help you choose after an examination." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I wear a daily lens for two days to save money?",
        a: [
          { type: "para", text: "Daily lenses are thin and not designed for cleaning or storage. Re-wearing them raises the risk of contamination and infection, even if the lens looks clean. If cost is a concern, ask your eye doctor about a two-weekly or monthly option that is built to be cleaned and reused safely." },
        ],
      },
      {
        q: "When does the 30-day period for monthly lenses start?",
        a: [
          { type: "para", text: "It starts the day you open the blister pack, regardless of how many days you actually wore the lens. Once exposed to air and solution, the material begins to collect deposits. Marking the opening date on your calendar or lens box makes it easier to replace them on time." },
        ],
      },
      {
        q: "Are daily lenses better for dry eyes?",
        a: [
          { type: "para", text: "Many people with mild dry eye find daily lenses more comfortable because a fresh, deposit-free lens is used each day. Material also matters, and some silicone hydrogel dailies hold moisture well. If dryness persists, the underlying dry eye may need treatment. Your doctor can assess your tear film and suggest options." },
        ],
      },
      {
        q: "Do I need a different prescription for daily and monthly lenses?",
        a: [
          { type: "para", text: "Your power may stay the same, but lens brand, curvature and diameter vary between products. Switching from monthly to daily lenses, or between brands, should be done after a fit check so the new lens centres and moves correctly on your eye." },
        ],
      },
      {
        q: "Are yearly contact lenses still available?",
        a: [
          { type: "para", text: "Some conventional soft lenses still exist, but most eye doctors now prefer frequent replacement lenses because yearly soft lenses build up deposits that irritate the eye. Rigid gas permeable lenses are an exception. They are designed for long-term use and are commonly replaced about once a year." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[CDC: Preventing eye infections when wearing contacts](https://www.cdc.gov/contact-lenses/prevention/index.html)" },
  ];
