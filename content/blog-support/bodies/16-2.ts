import type { BlogBlock } from "@/content/blog-bodies";

// Article 16.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Blink, rinse with clean water or saline, and gently pull the upper eyelid over the lower lid. Do not use fingers, tweezers or cloth to remove particles from the eye surface. Seek prompt care if the sensation continues after rinsing, or immediately if something hit the eye at high speed." },
      ],
    },
    { type: "para", text: "Most small particles in the eye, such as dust, sand or an eyelash, wash out naturally with blinking and tears or with gentle rinsing using clean water. Rubbing should be avoided because it can scratch the cornea. If the feeling persists, vision is blurred or the particle is metal, glass or stuck in the eye, see an eye doctor." },
    { type: "heading", text: "Step-by-Step: Removing a Small Particle" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Wash your hands with soap and water."],
        ["Do not rub. Rubbing can drag the particle across the cornea."],
        ["Blink several times. Tears may wash it out naturally."],
        ["Rinse the eye with clean water or sterile saline. Use a clean cup or tilt your head under a gently running tap."],
        ["Lift the upper lid gently and pull it down over the lower lid. The lower lashes may sweep the particle away."],
        ["Look in a mirror in good light. If you see a particle in the corner of the eye or on the lower lid, it may be lifted gently with a clean, moist cotton bud, but never touch the cornea, the clear part over the coloured iris."],
      ],
    },
    { type: "heading", text: "Where Is the Particle, and What Should You Do?" },
    {
      type: "table",
      text: "",
      head: ["Where it is", "What to try", "When to stop and get help"],
      rows: [
        ["Under the upper eyelid", "Blink, rinse, pull the upper lid over the lower lid", "Feeling persists after rinsing"],
        ["On the lower lid or corner", "Rinse; lift gently with a clean, damp cotton bud", "Particle will not move"],
        ["On the cornea (clear centre)", "Rinse only; do not touch it", "Always see an eye doctor"],
        ["Metal, glass or high-speed fragment", "Do not touch or rinse; cover loosely", "Emergency care at once"],
      ],
    },
    { type: "heading", text: "What Not to Do" },
    { type: "item", text: "Do not rub the eye" },
    { type: "item", text: "Do not use tweezers, needles or sharp objects" },
    { type: "item", text: "Do not try to scrape anything off the coloured part of the eye" },
    { type: "item", text: "Do not use home remedies like milk or oil" },
    { type: "item", text: "Do not ignore a feeling that persists after rinsing" },
    { type: "para", text: "For chemicals, powders or liquids, follow our guide to [chemical splashes in the eye](link:16.1) instead." },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "See an eye doctor the same day if:" },
    { type: "item", text: "The gritty feeling continues after rinsing" },
    { type: "item", text: "You have pain, watering and light sensitivity" },
    { type: "item", text: "Vision is blurred" },
    { type: "item", text: "The particle is visible on the cornea and does not wash off" },
    { type: "item", text: "The eye becomes red over the next day" },
    { type: "para", text: "Seek emergency care if:" },
    { type: "item", text: "Something hit the eye at high speed, such as during grinding, hammering or drilling metal" },
    { type: "item", text: "Glass or a sharp object may have entered the eye" },
    { type: "item", text: "There is bleeding or the pupil looks irregular" },
    { type: "para", text: "High-speed fragments can penetrate the eye with little pain. Leave them alone and seek care." },
    { type: "heading", text: "Why Is Metal in the Eye Special?" },
    { type: "para", text: "Small metal fragments from grinding or welding often embed in the cornea. Within hours, iron particles can leave a rust ring. An eye doctor removes the fragment and rust under a slit lamp using anaesthetic drops. Leaving metal in the eye increases the risk of infection and scarring." },
    { type: "heading", text: "What Happens After Removal?" },
    { type: "para", text: "Removing a particle may leave a small scratch, called a corneal abrasion (see our [guide to scratched eyes](link:16.3)). It usually heals in a few days with antibiotic drops and lubricants. Watch for worsening pain, discharge or reduced vision, which may signal infection." },
    { type: "heading", text: "How to Prevent Foreign Bodies in the Eye" },
    { type: "item", text: "Wear safety glasses for grinding, drilling, sawing and gardening" },
    { type: "item", text: "Wear sunglasses on windy, dusty days and on two-wheelers" },
    { type: "item", text: "Keep car and bike visors down" },
    { type: "item", text: "Do not rub eyes after handling dust or plants" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Most small particles wash out with blinking and rinsing." },
    { type: "item", text: "Never rub or use sharp objects on the eye." },
    { type: "item", text: "Persistent grittiness, pain or blur needs a same-day check." },
    { type: "item", text: "High-speed metal or glass injuries are emergencies." },
    { type: "item", text: "Protective eyewear prevents most foreign body injuries." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a complete overview of eye emergencies, read our [Eye Injury First Aid guide](link:16.0). If you need a foreign body removed, [Mungale Eye Hospital](/contact-us/#book) in Kothi, Vadodara, can help." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Why does it still feel like something is in my eye after it is gone?",
        a: [
          { type: "para", text: "A particle can leave a small scratch on the cornea, which causes a persistent gritty feeling even after it has been removed. This often settles within a day or two. If the sensation lasts longer, worsens or comes with blurred vision, see an eye doctor to check for a scratch or remaining particle." },
        ],
      },
      {
        q: "Can I use eye drops to wash out dust?",
        a: [
          { type: "para", text: "Sterile saline or preservative-free lubricating drops can help rinse small particles. Plain clean water also works. Avoid medicated or redness-relief drops for this purpose. If rinsing does not relieve the discomfort, an eye examination is recommended." },
        ],
      },
      {
        q: "How do eye doctors remove a foreign body?",
        a: [
          { type: "para", text: "After numbing the eye with anaesthetic drops, the doctor uses a slit lamp microscope and a fine sterile instrument to lift the particle out. Any rust ring from metal is also removed. Antibiotic drops are usually prescribed afterwards to reduce infection risk." },
        ],
      },
      {
        q: "Is it dangerous to leave a small particle in the eye?",
        a: [
          { type: "para", text: "A particle left on the eye can scratch the cornea with every blink and introduce infection. Metal particles may cause rust staining. If a particle does not wash out with rinsing, it should be removed by an eye doctor rather than left in place." },
        ],
      },
      {
        q: "What should I do if something hits my eye while grinding metal?",
        a: [
          { type: "para", text: "Do not rub the eye or try to remove anything. Cover it loosely with a shield or clean cup and seek emergency eye care. High-speed metal fragments can penetrate the eye with little pain. An eye examination and sometimes scans are needed to find and treat them." },
        ],
      },
      ],
    },
  ];
