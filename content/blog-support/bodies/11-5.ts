import type { BlogBlock } from "@/content/blog-bodies";

// Article 11.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Cosmetic lenses, even with zero power, are medical devices that sit on the cornea. A poor fit, low-oxygen material or contaminated lens can harm the eye. Get them fitted after an eye examination, follow hygiene rules, never share them and remove them at the first sign of pain or redness." },
      ],
    },
    { type: "para", text: "Coloured contact lenses are safe only when they are fitted and supplied by an eye care professional and cared for like any other lens. Lenses bought without a prescription, from street stalls, salons, costume shops or unverified online sellers, carry a real risk of corneal scratches, infections and in serious cases permanent scarring." },
    { type: "heading", text: "Why Do Zero-Power Lenses Need a Prescription?" },
    { type: "para", text: "A contact lens must match the curve and size of your cornea. Too tight, and it reduces oxygen flow and leaves marks on the eye. Too loose, and it moves around and rubs the surface. A \"one size fits all\" cosmetic lens rarely fits well." },
    { type: "para", text: "Colour is usually printed into the lens. In lower-quality lenses, the pigment layer can sit close to the surface, making the lens rougher and less oxygen-permeable. Regulated lenses supplied through clinics are made and tested to safety standards." },
    { type: "heading", text: "What Can Go Wrong?" },
    { type: "h3", text: "Corneal Abrasion" },
    { type: "para", text: "A badly fitting or rough lens can scratch the corneal surface, causing pain, watering and light sensitivity." },
    { type: "h3", text: "Corneal Infection" },
    { type: "para", text: "Scratches give bacteria and fungi a route into the cornea. Sharing lenses, poor storage and wearing them overnight make infection more likely. An infected cornea can develop a [corneal ulcer](/blog/corneal-ulcer-keratitis-symptoms-treatment/), which needs urgent treatment." },
    { type: "h3", text: "Reduced Vision at Night" },
    { type: "para", text: "The coloured ring can shift slightly over the pupil, especially in dim light when the pupil widens. Some people notice haziness or a narrower field of view, which matters when driving." },
    { type: "h3", text: "Allergic Reactions" },
    { type: "para", text: "Cheap solutions or lens materials can trigger redness and itching." },
    { type: "heading", text: "Who Is Most at Risk?" },
    { type: "para", text: "People who wear cosmetic lenses only occasionally, such as for weddings, festivals or photo shoots, are often less familiar with hygiene rules. Teenagers sharing lenses with friends is another common scenario. Lenses kept for months and reused for each event also carry higher risk." },
    { type: "heading", text: "How to Wear Coloured Lenses Safely" },
    { type: "item", text: "Have an eye examination and lens fitting first" },
    { type: "item", text: "Buy only from a licensed eye care provider" },
    { type: "item", text: "Prefer daily disposable coloured lenses for occasional use" },
    { type: "item", text: "Never share lenses with anyone" },
    { type: "item", text: "Do not sleep, swim or shower in them" },
    { type: "item", text: "Remove them at once if your eye feels painful or looks red" },
    { type: "heading", text: "When to Seek Help" },
    { type: "para", text: "Remove the lenses and see an eye doctor the same day if you develop pain, redness, discharge, blurred vision or sensitivity to light. Do not wait to see if it settles, and do not use leftover eye drops. Early treatment of a lens-related infection generally leads to better outcomes." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Coloured lenses are medical devices, even without power." },
    { type: "item", text: "Unprescribed lenses can cause abrasions and serious infections." },
    { type: "item", text: "A proper fitting and licensed supplier make them much safer." },
    { type: "item", text: "Never share cosmetic lenses." },
    { type: "item", text: "Pain and redness mean remove the lens and seek care." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Cosmetic lenses follow the same safety rules covered in our [Contact Lenses Guide](link:11.0). If you would like to wear coloured lenses for an occasion, our team can examine your eyes and fit them safely." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I buy coloured lenses online without a prescription?",
        a: [
          { type: "para", text: "Lenses sold without a fitting carry higher risks because they may not match your cornea or meet safety standards. It is safer to get an eye examination first and buy lenses through a licensed provider who can confirm the brand and fit suit your eyes, even if you only want them for one event." },
        ],
      },
      {
        q: "Are coloured lenses safe for teenagers?",
        a: [
          { type: "para", text: "They can be, provided a parent ensures the teenager has a proper fitting, uses daily disposable lenses where possible and understands hygiene rules. Sharing lenses among friends is a common and risky habit in this age group. Clear guidance from the eye doctor helps keep wear safe." },
        ],
      },
      {
        q: "Can I wear coloured lenses if I already wear glasses?",
        a: [
          { type: "para", text: "Yes. Coloured lenses are available with power for short-sightedness and, in some ranges, for astigmatism. A fitting determines your contact lens prescription, which can differ from your glasses. This lets you change eye colour and see clearly at the same time." },
        ],
      },
      {
        q: "How long can I wear coloured lenses in a day?",
        a: [
          { type: "para", text: "Wearing time depends on the lens material and your eyes. Many coloured lenses allow less oxygen through than clear silicone hydrogel lenses, so shorter wearing times are often advised. Your eye doctor will suggest a safe limit, and lenses should always be removed before sleeping." },
        ],
      },
      {
        q: "What should I do if a coloured lens feels stuck?",
        a: [
          { type: "para", text: "Wash your hands, add a few drops of lens-compatible lubricant and blink gently to let the lens float. Then try removing it again. If you cannot remove it, or the eye becomes painful or red, see an eye doctor promptly rather than forcing the lens out." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[FDA: Decorative contact lenses](https://www.fda.gov/medical-devices/contact-lenses/decorative-contact-lenses)" },
  ];
