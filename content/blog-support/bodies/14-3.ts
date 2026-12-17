import type { BlogBlock } from "@/content/blog-bodies";

// Article 14.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Viral and bacterial conjunctivitis are usually managed without steroids. If a steroid is needed, for example when the cornea is inflamed after viral conjunctivitis, the eye doctor prescribes it for a set period and checks eye pressure and healing. Using steroid drops from a pharmacy, a relative or an old prescription is risky." },
      ],
    },
    { type: "para", text: "Steroid eye drops should not be used for eye flu without an eye examination. They can make red, irritated eyes feel better quickly, but in some infections they can make things worse, and with repeated use they can raise eye pressure and contribute to glaucoma and cataract. Steroids do have a role in eye care, but only after a doctor confirms the cause." },
    { type: "heading", text: "What Do Steroid Eye Drops Do?" },
    { type: "para", text: "Steroids, also called corticosteroids, reduce inflammation. They calm redness, swelling and discomfort. That is why many people feel immediate relief and assume the drop is curing the problem." },
    { type: "para", text: "But steroids do not kill viruses, bacteria or fungi. They also lower the eye's local defences, which can allow some infections to grow." },
    { type: "heading", text: "What Are the Risks of Using Steroids Without Examination?" },
    { type: "h3", text: "Worsening Certain Infections" },
    { type: "para", text: "Herpes simplex keratitis, a viral infection of the cornea, can look like ordinary eye flu early on. Steroids can make it spread and deepen. Fungal infections, more common after injury with vegetable matter or in contact lens wearers, can also worsen. A [corneal ulcer](/blog/corneal-ulcer-left-untreated/) treated with steroids alone may become much more serious." },
    { type: "h3", text: "Raised Eye Pressure" },
    { type: "para", text: "Some people respond to steroids with a rise in intraocular pressure, the fluid pressure inside the eye. This is called a steroid response. If unnoticed, it can damage the optic nerve and lead to steroid-induced glaucoma. It often causes no symptoms until damage has occurred." },
    { type: "h3", text: "Cataract" },
    { type: "para", text: "Long-term or repeated steroid use is linked with a type of cataract called posterior subcapsular cataract, which can affect reading and cause glare." },
    { type: "h3", text: "Masking the Real Problem" },
    { type: "para", text: "Feeling better can delay proper diagnosis of conditions like uveitis or a corneal ulcer." },
    { type: "heading", text: "When Are Steroids Appropriate?" },
    { type: "para", text: "Eye doctors may prescribe steroid drops for:" },
    { type: "item", text: "Inflammation of the cornea following viral conjunctivitis, causing [blurred vision](link:14.5)" },
    { type: "item", text: "Severe allergic conjunctivitis, such as vernal keratoconjunctivitis, for short periods" },
    { type: "item", text: "Uveitis and post-surgical inflammation" },
    { type: "para", text: "In these cases, the doctor chooses the strength, sets the duration, tapers the dose and checks eye pressure during follow-up." },
    { type: "heading", text: "How Can You Tell if a Drop Contains Steroids?" },
    { type: "para", text: "Many combination drops sold in pharmacies contain both an antibiotic and a steroid, which is why reading the label matters. Names of common steroid ingredients include dexamethasone, prednisolone, fluorometholone, loteprednol and betamethasone. If you are unsure, ask the pharmacist and your eye doctor before using a drop." },
    { type: "heading", text: "What Should You Do Instead?" },
    { type: "para", text: "For suspected eye flu:" },
    { type: "item", text: "Use cold compresses and preservative-free lubricating drops" },
    { type: "item", text: "Keep hands clean and avoid rubbing" },
    { type: "item", text: "See an eye doctor if symptoms are severe or not improving" },
    { type: "para", text: "Seek prompt care if you have pain, light sensitivity, blurred vision or a white spot on the cornea." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Steroid drops reduce inflammation but do not treat infection." },
    { type: "item", text: "Used wrongly, they can worsen some infections." },
    { type: "item", text: "They can raise eye pressure and cause glaucoma silently." },
    { type: "item", text: "Long-term use can lead to cataract." },
    { type: "item", text: "Use steroid drops only when prescribed after examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on managing eye flu safely, read our [Conjunctivitis guide](link:14.0), or visit [Mungale Eye Hospital](/contact-us/#book) for an eye check." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Why did my eye feel better quickly with steroid drops?",
        a: [
          { type: "para", text: "Steroids reduce inflammation, so redness, swelling and discomfort ease quickly. This relief does not mean the underlying infection has been treated. In some infections, the condition can worsen beneath the surface while the eye feels better, which is why steroids should follow an examination." },
        ],
      },
      {
        q: "I used steroid drops for a few days without a prescription. What should I do?",
        a: [
          { type: "para", text: "Stop using them only after speaking with an eye doctor, and arrange an eye examination. The doctor will check for infection, corneal involvement and eye pressure. Short use is often harmless, but it is important to confirm that nothing has been masked or worsened." },
        ],
      },
      {
        q: "Can steroid eye drops cause glaucoma?",
        a: [
          { type: "para", text: "Yes, in some people. Steroids can raise eye pressure, particularly with prolonged use or in people with a family history of glaucoma. Raised pressure usually causes no symptoms, so it is detected only through eye pressure checks. Eye doctors monitor pressure when prescribing steroid drops for longer periods." },
        ],
      },
      {
        q: "Are antibiotic-steroid combination drops safe for eye flu?",
        a: [
          { type: "para", text: "Combination drops have specific uses but are not routinely needed for viral eye flu. The steroid component carries the same risks as any steroid drop. These drops should only be used when an eye doctor has examined the eye and decided they are appropriate." },
        ],
      },
      {
        q: "Are steroid tablets or inhalers also a risk for the eyes?",
        a: [
          { type: "para", text: "Long-term steroid use in any form, including tablets, inhalers, nasal sprays and skin creams near the eyes, can raise eye pressure and contribute to cataract in some people. If you use steroids regularly for another condition, periodic eye checks are a sensible precaution." },
        ],
      },
      ],
    },
  ];
