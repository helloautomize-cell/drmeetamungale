import type { BlogBlock } from "@/content/blog-bodies";

// Article 15.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "For most mild to moderate eye allergies, dual-action antihistamine and mast cell stabiliser drops are effective and suitable for regular use during allergy seasons. Steroid drops work strongly but carry risks like raised eye pressure and cataract, so they are prescribed for short periods with follow-up." },
      ],
    },
    { type: "para", text: "Anti-allergy eye drops reduce the itching, redness and watering of allergic conjunctivitis. The main types are antihistamine drops for quick relief, mast cell stabiliser drops for prevention, dual-action drops that combine both, and steroid drops for more severe inflammation. Steroids and immunomodulators should only be used under an eye doctor's supervision." },
    { type: "heading", text: "Types of Anti-Allergy Eye Drops" },
    { type: "h3", text: "Antihistamine Drops" },
    { type: "para", text: "Histamine is the chemical responsible for much of the itching in eye allergy. Antihistamine drops block it, giving relief within minutes. They work well for sudden flare-ups." },
    { type: "h3", text: "Mast Cell Stabilisers" },
    { type: "para", text: "Mast cells release histamine when exposed to allergens. Stabiliser drops make these cells less reactive. They take several days to reach full effect, so they work best when used regularly, sometimes starting before your usual allergy season." },
    { type: "h3", text: "Dual-Action Drops" },
    { type: "para", text: "Many modern drops combine antihistamine and mast cell stabilising effects. They offer quick relief and ongoing prevention, often with once or twice daily use. These are commonly prescribed first-line drops." },
    { type: "h3", text: "Steroid Drops" },
    { type: "para", text: "Steroids calm inflammation strongly and are used for severe allergic flares, such as in vernal keratoconjunctivitis (VKC). Risks include:" },
    { type: "item", text: "Raised eye pressure, which can lead to glaucoma without symptoms" },
    { type: "item", text: "Cataract with prolonged use" },
    { type: "item", text: "Worsening of certain eye infections" },
    { type: "para", text: "Your eye doctor will use the lowest effective strength, taper the dose and check eye pressure." },
    { type: "para", text: "Steroid drops are most often needed in [vernal keratoconjunctivitis in children](link:15.2)." },
    { type: "h3", text: "Immunomodulator Drops" },
    { type: "para", text: "Cyclosporine and tacrolimus drops are used for chronic allergic conditions like VKC and atopic keratoconjunctivitis. They reduce long-term inflammation and help limit steroid use." },
    { type: "h3", text: "Lubricating Drops" },
    { type: "para", text: "Preservative-free artificial tears are not medicated but help by washing allergens away and soothing the eye surface. They can be used alongside anti-allergy drops." },
    { type: "heading", text: "Anti-Allergy Drops at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Type", "How quickly it works", "Best used for", "Main caution"],
      rows: [
        ["Antihistamine", "Within minutes", "Sudden itching", "Short-lived effect"],
        ["Mast cell stabiliser", "After several days of regular use", "Prevention before and during the season", "Not for instant relief"],
        ["Dual-action", "Quick relief plus ongoing control", "First-line treatment for most people", "Mild stinging in some"],
        ["Steroid", "Strong, within days", "Severe flares under supervision", "Raised pressure, cataract, infection risk"],
        ["Immunomodulator", "Builds over weeks", "Chronic VKC and atopic disease", "Stinging at first"],
        ["Lubricating (preservative-free)", "Immediate comfort", "Washing allergens away", "Does not treat the allergy itself"],
      ],
    },
    { type: "heading", text: "Drops to Be Careful With" },
    { type: "h3", text: "Redness-Relief Drops" },
    { type: "para", text: "Decongestant drops shrink blood vessels and whiten the eye quickly. With frequent use, they can cause rebound redness and do not treat the allergy itself." },
    { type: "h3", text: "Combination Drops From the Pharmacy" },
    { type: "para", text: "Some over-the-counter combinations contain steroids. Check ingredients or ask your eye doctor before use." },
    { type: "heading", text: "How to Use Eye Drops Effectively" },
    { type: "item", text: "Wash hands before use" },
    { type: "item", text: "Tilt your head back, pull down the lower lid and place one drop" },
    { type: "item", text: "Close your eye gently for a minute and press lightly at the inner corner" },
    { type: "item", text: "Wait about five minutes between different drops" },
    { type: "item", text: "Store drops as directed. Some feel more soothing when kept cool" },
    { type: "item", text: "Remove contact lenses before using drops unless told otherwise" },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "See an eye doctor if symptoms continue despite over-the-counter drops, if you need drops for weeks at a time, or if you have pain, reduced vision or light sensitivity. Children with persistent eye allergy and rubbing should be checked for corneal changes." },
    { type: "para", text: "See also our articles on [seasonal eye allergies](link:15.5), for advice on starting drops before the season, and [eye rubbing and keratoconus](link:15.3), for why itching should be controlled early." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Antihistamines give quick relief; mast cell stabilisers prevent flares." },
    { type: "item", text: "Dual-action drops suit most people with eye allergies." },
    { type: "item", text: "Steroid drops need supervision because of pressure and cataract risk." },
    { type: "item", text: "Avoid long-term use of redness-relief drops." },
    { type: "item", text: "Persistent symptoms deserve an eye examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on managing eye allergies, read our [Eye Allergies guide](link:15.0), or book an assessment at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Which eye drop is best for itchy allergic eyes?",
        a: [
          { type: "para", text: "For most people, a dual-action drop that combines antihistamine and mast cell stabiliser effects provides fast relief and ongoing prevention. The right choice depends on severity, age and any other eye conditions. An eye doctor can recommend a drop and how often to use it." },
        ],
      },
      {
        q: "Can I use anti-allergy drops every day?",
        a: [
          { type: "para", text: "Many antihistamine and mast cell stabiliser drops are designed for regular daily use during allergy seasons. Steroid drops are different and should not be used daily for long periods without supervision. Ask your eye doctor how long you should continue any drop." },
        ],
      },
      {
        q: "Why do my allergy drops sting?",
        a: [
          { type: "para", text: "Mild stinging for a few seconds is common with some anti-allergy and immunomodulator drops. Keeping drops cool may make them more comfortable. Persistent stinging, redness or swelling after use may suggest sensitivity to the drop or its preservative, which should be discussed with your doctor." },
        ],
      },
      {
        q: "Are steroid drops safe for allergies?",
        a: [
          { type: "para", text: "Steroid drops are very effective for severe allergic inflammation, but they can raise eye pressure and cause cataract with prolonged use. When prescribed for short periods with regular eye pressure checks, they are generally used safely. They should never be used long-term without supervision." },
        ],
      },
      {
        q: "Can oral allergy tablets replace eye drops?",
        a: [
          { type: "para", text: "Oral antihistamines can help when eye symptoms come with sneezing and a runny nose, but they may dry the eyes and are often less effective for eye itching than drops. Many people use both. Your doctor can advise on the best combination." },
        ],
      },
      ],
    },
  ];
