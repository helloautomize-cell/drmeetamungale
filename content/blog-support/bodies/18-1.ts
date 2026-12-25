import type { BlogBlock } from "@/content/blog-bodies";

// Article 18.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "One drop per dose is enough. Do not touch the bottle tip to your eye. Pressing the inner corner keeps the drop in the eye longer and reduces absorption into the body. Space different drops at least five minutes apart, and use ointments last." },
      ],
    },
    { type: "para", text: "To put eye drops in correctly, wash your hands, tilt your head back, pull down the lower eyelid, place one drop into the pocket without touching the eye, then close your eye gently and press the inner corner for one to two minutes. Wait at least five minutes before using another drop. Good technique helps the medicine work and reduces side effects." },
    { type: "heading", text: "Step-by-Step Technique" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Wash your hands with soap and water."],
        ["Check the bottle, including the name and expiry date."],
        ["Shake it if the label says so."],
        ["Remove the cap and place it on a clean surface, open side up."],
        ["Tilt your head back or lie down. Look up at the ceiling."],
        ["Pull down your lower lid with one finger to make a small pocket."],
        ["Hold the bottle above your eye, close but not touching."],
        ["Squeeze one drop into the pocket."],
        ["Close your eye gently for one to two minutes. Avoid blinking hard or squeezing."],
        ["Press the inner corner of your eye, beside the nose, during that time."],
        ["Wipe away excess with a clean tissue."],
        ["Replace the cap immediately."],
      ],
    },
    { type: "heading", text: "Why Press the Inner Corner?" },
    { type: "para", text: "The tear duct at the inner corner drains tears, and drops, into the nose and throat. From there, medicine can enter the bloodstream. Pressing gently blocks this route, keeping more medicine in the eye and reducing side effects such as a bitter taste or effects on heart rate and breathing." },
    { type: "para", text: "Side effects of glaucoma drops are covered in our article on [side effects of glaucoma eye drops](link:18.2)." },
    { type: "heading", text: "How Long to Wait Between Drops" },
    { type: "para", text: "Wait at least five minutes between different eye drops. The eye holds only a small amount of fluid. A second drop too soon washes out the first." },
    { type: "para", text: "If you use an eye gel or ointment, apply it last, after all drops." },
    { type: "heading", text: "Timing Cheat Sheet" },
    {
      type: "table",
      text: "",
      head: ["Situation", "What to do"],
      rows: [
        ["Two different drops", "Wait at least five minutes between them"],
        ["Drop and gel or ointment", "Use the gel or ointment last"],
        ["Drop and lubricating tears", "Wait five minutes between them"],
        ["Wearing contact lenses", "Remove lenses first; ask how long to wait before putting them back"],
        ["Unsure the drop went in", "Ask your doctor; some advise one more drop"],
        ["Running out early", "Ask for a refill before the bottle empties"],
      ],
    },
    { type: "heading", text: "Tips for Elderly Patients and Shaky Hands" },
    { type: "item", text: "Lie down on a bed with your head on a pillow" },
    { type: "item", text: "Rest your hand on your forehead or the bridge of your nose for stability" },
    { type: "item", text: "Use a mirror or ask a family member for help" },
    { type: "item", text: "Keep drops in the fridge if allowed. A cool drop is easier to feel landing" },
    { type: "item", text: "Ask your eye doctor about eye drop guide aids that help position the bottle" },
    { type: "heading", text: "How Do I Know the Drop Went In?" },
    { type: "para", text: "You may feel a cool sensation or slight sting, or taste the drop briefly. If you are unsure whether the drop went in, it is generally fine to use one more drop, but avoid repeating drops again and again." },
    { type: "para", text: "If you often forget doses, see [missed a glaucoma eye drop dose](link:18.3)." },
    { type: "heading", text: "Common Mistakes" },
    { type: "item", text: "Touching the bottle to the eye or lashes, which can contaminate the bottle" },
    { type: "item", text: "Using several drops at once" },
    { type: "item", text: "Blinking hard right after the drop" },
    { type: "item", text: "Putting in different drops back to back" },
    { type: "item", text: "Using drops after the expiry date or beyond the time allowed after opening" },
    { type: "heading", text: "Contact Lens Wearers" },
    { type: "para", text: "Remove contact lenses before using most medicated drops unless told otherwise. Wait the time recommended by your eye doctor, often about 15 minutes, before reinserting lenses." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "One drop per dose is enough." },
    { type: "item", text: "Close your eye and press the inner corner for one to two minutes." },
    { type: "item", text: "Wait five minutes between different drops." },
    { type: "item", text: "Do not touch the bottle tip to the eye." },
    { type: "item", text: "Ask for help or aids if you find drops difficult." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Correct technique is central to glaucoma care. For more, read our [Glaucoma Eye Drops guide](link:18.0). Our team at [Mungale Eye Hospital](/contact-us/#book) is happy to check your drop technique at your next visit." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How many drops should I put in each eye?",
        a: [
          { type: "para", text: "One drop is enough for each dose. The eye can only hold a small volume, so extra drops simply overflow and may increase side effects without improving the effect. If you are unsure whether a drop went in, it is usually fine to use one more." },
        ],
      },
      {
        q: "Should I blink after putting in eye drops?",
        a: [
          { type: "para", text: "Avoid blinking hard right after putting in a drop. Instead, close your eye gently for one to two minutes and press the inner corner. Hard blinking pumps the drop into the tear duct and away from the eye." },
        ],
      },
      {
        q: "Can I use eye drops while wearing contact lenses?",
        a: [
          { type: "para", text: "Most medicated drops should be used with contact lenses removed, as some preservatives can be absorbed into soft lenses. Lubricating drops labelled for contact lens use are an exception. Wait about 15 minutes, or as advised, before putting your lenses back in." },
        ],
      },
      {
        q: "How long is an eye drop bottle good for after opening?",
        a: [
          { type: "para", text: "Many eye drop bottles should be discarded about four weeks after opening, even if some liquid remains, to reduce contamination risk. Some have different instructions. Check the label and write the opening date on the bottle as a reminder." },
        ],
      },
      {
        q: "Is it okay to keep eye drops in the fridge?",
        a: [
          { type: "para", text: "Some eye drops must be refrigerated, while others are stored at room temperature. Check the label. If allowed, storing drops in the fridge can make them easier to feel landing in the eye. Never freeze eye drops or leave them in hot places like a car." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: How to put in eye drops](https://www.aao.org/eye-health/treatments/how-to-put-in-eye-drops)" },
    { type: "item", text: "[National Eye Institute: How to put in eye drops](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma/glaucoma-medicines/how-put-eye-drops)" },
  ];
