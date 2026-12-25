import type { BlogBlock } from "@/content/blog-bodies";

// Article 18.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Missed once? Put it in when you remember, or wait for the next dose if it is close. Missed often? Talk to your eye doctor about reminders, simpler regimens or laser treatment that may reduce the number of drops you need." },
      ],
    },
    { type: "para", text: "If you miss a glaucoma eye drop dose, use it as soon as you remember, unless your next dose is due soon. In that case, skip the missed dose and carry on as usual. Never use a double dose. An occasional missed dose is unlikely to cause harm, but regular missed doses can let eye pressure rise and allow glaucoma to progress silently." },
    { type: "heading", text: "What Happens When You Miss a Dose?" },
    { type: "para", text: "Glaucoma drops work for a set period, usually 12 or 24 hours. When a dose is missed, the effect wears off and eye pressure may start to rise. A single missed dose usually causes only a temporary change. Repeated missed doses can cause pressure to fluctuate or stay higher than your target, which may damage the optic nerve over time." },
    { type: "para", text: "Pressure fluctuations themselves may also be harmful in glaucoma, which is why consistency matters." },
    { type: "heading", text: "What to Do if You Miss a Dose" },
    { type: "h3", text: "Once-Daily Drops" },
    { type: "item", text: "If you remember and the next dose is still many hours away, use it then and return to your normal time the next day" },
    { type: "item", text: "If it is nearly time for the next dose, skip the missed one" },
    { type: "h3", text: "Twice-Daily Drops" },
    { type: "item", text: "If you remember within a few hours, use it" },
    { type: "item", text: "If the next dose is due soon, skip the missed one" },
    { type: "para", text: "When in doubt, ask your eye doctor or pharmacist for specific guidance on your drops." },
    { type: "h3", text: "Never Double Up" },
    { type: "para", text: "Using two drops to make up for a missed one does not improve pressure control and may increase side effects." },
    { type: "heading", text: "Missed Dose Quick Guide" },
    {
      type: "table",
      text: "",
      head: ["Your schedule", "You remember", "What to do"],
      rows: [
        ["Once daily", "Next dose is still many hours away", "Use the drop, then go back to your usual time"],
        ["Once daily", "Close to the next dose", "Skip the missed dose"],
        ["Twice daily", "Within a few hours", "Use the drop"],
        ["Twice daily", "Next dose is soon", "Skip the missed dose"],
        ["Any schedule", "Not sure", "Ask your doctor or pharmacist"],
        ["Any schedule", "Tempted to use two", "Never double up"],
      ],
    },
    { type: "heading", text: "Why Do People Miss Drops?" },
    { type: "item", text: "Forgetting during busy days or travel" },
    { type: "item", text: "No symptoms, so it feels unnecessary" },
    { type: "item", text: "Side effects like stinging or redness" },
    { type: "item", text: "Difficulty putting drops in" },
    { type: "item", text: "Running out before refilling" },
    { type: "item", text: "Complex regimens with several drops" },
    { type: "heading", text: "Practical Tips to Remember Your Drops" },
    { type: "item", text: "Link drops to a daily habit, such as brushing teeth or a meal" },
    { type: "item", text: "Set phone alarms or use a medication reminder app" },
    { type: "item", text: "Keep a tick chart on the fridge or bathroom mirror" },
    { type: "item", text: "Store drops where you see them but away from heat" },
    { type: "item", text: "Keep a spare bottle in your bag for travel" },
    { type: "item", text: "Ask a family member to help or remind you" },
    { type: "item", text: "Refill early, before the bottle runs out" },
    { type: "para", text: "For help with technique, see [how to put eye drops correctly](link:18.1)." },
    { type: "heading", text: "When to Talk to Your Doctor" },
    { type: "para", text: "Tell your eye doctor if you often miss doses or find drops hard to use. Options may include:" },
    { type: "item", text: "Switching to once-daily drops" },
    { type: "item", text: "Combination drops to reduce the number of bottles" },
    { type: "item", text: "Help with technique or eye drop aids" },
    { type: "item", text: "[Selective laser trabeculoplasty](/treatments/glaucoma-treatments/), which can lower pressure and sometimes reduce or replace drops" },
    { type: "para", text: "Being honest about missed doses helps your doctor interpret pressure readings correctly." },
    { type: "para", text: "Our article on [SLT laser versus eye drops](link:18.4) explains the option in more detail." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Use a missed dose when you remember unless the next is due soon." },
    { type: "item", text: "Never double up." },
    { type: "item", text: "Occasional misses are usually harmless; frequent misses are not." },
    { type: "item", text: "Reminders and routines help consistency." },
    { type: "item", text: "Tell your doctor if you struggle so treatment can be adjusted." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on daily glaucoma management, read our [Glaucoma Eye Drops guide](link:18.0), or speak to our glaucoma team at [Mungale Eye Hospital](/contact-us/#book)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Will missing one glaucoma drop damage my eyes?",
        a: [
          { type: "para", text: "Missing a single dose is unlikely to cause lasting harm. Eye pressure may rise temporarily until your next dose. The concern is repeated missed doses, which can allow pressure to stay higher than your target and slowly damage the optic nerve over time." },
        ],
      },
      {
        q: "Should I put in two drops if I forgot the last dose?",
        a: [
          { type: "para", text: "No. Do not double the dose. Extra drops do not improve pressure control and may increase side effects. Simply use your next dose at the usual time, or take the missed dose when you remember if the next one is not due soon." },
        ],
      },
      {
        q: "What if I forget my drops while travelling?",
        a: [
          { type: "para", text: "Try to get a replacement as soon as possible from a pharmacy, ideally the same medicine. Contact your eye doctor if you are unsure what to buy or will miss more than a day or two. Keeping a spare bottle in your hand luggage helps prevent this." },
        ],
      },
      {
        q: "Should I tell my doctor if I miss doses?",
        a: [
          { type: "para", text: "Yes. Your doctor uses pressure readings to judge whether treatment is working. If doses are missed, readings may look higher than expected, and the doctor may add medicines unnecessarily. Honest communication helps find the right plan for you." },
        ],
      },
      {
        q: "Can laser treatment replace glaucoma drops?",
        a: [
          { type: "para", text: "Selective laser trabeculoplasty can lower eye pressure in many people with open-angle glaucoma. Some patients can reduce or stop drops afterwards, while others still need them. Its effect may wear off over years. Your eye doctor can advise whether it suits you." },
        ],
      },
      ],
    },
  ];
