import type { BlogBlock } from "@/content/blog-bodies";

// Article 17.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Some people are \"steroid responders,\" meaning their eye pressure rises with steroid use. Pressure often returns to normal after the steroid is reduced or stopped, but optic nerve damage that has already occurred is permanent. Anyone using steroids long-term, especially eye drops, should have their eye pressure checked regularly." },
      ],
    },
    { type: "para", text: "Steroid-induced glaucoma is a form of secondary glaucoma caused by a rise in eye pressure due to corticosteroid use. It is most common with steroid eye drops but can also occur with tablets, injections, inhalers, nasal sprays and skin creams applied near the eyes. Because raised pressure causes no symptoms, it can damage the optic nerve unnoticed. Regular pressure checks during steroid use prevent most problems." },
    { type: "heading", text: "How Do Steroids Raise Eye Pressure?" },
    { type: "para", text: "Steroids can change the trabecular meshwork, the drainage tissue in the eye, making it harder for fluid to flow out. As drainage slows, pressure builds. The effect depends on the steroid's strength, dose, duration and route." },
    { type: "heading", text: "Who Is at Higher Risk?" },
    { type: "item", text: "People with existing glaucoma or ocular hypertension" },
    { type: "item", text: "People with a family history of glaucoma" },
    { type: "item", text: "High myopia" },
    { type: "item", text: "Diabetes" },
    { type: "item", text: "Children, who can be strong steroid responders" },
    { type: "item", text: "Those with connective tissue disorders" },
    { type: "item", text: "Anyone using steroid eye drops for weeks or months" },
    { type: "heading", text: "Common Sources of Steroid Exposure" },
    { type: "item", text: "Eye drops for allergy, eye flu, uveitis and after surgery" },
    { type: "item", text: "Combination antibiotic-steroid drops bought without a prescription" },
    { type: "item", text: "Tablets for asthma, arthritis or autoimmune conditions" },
    { type: "item", text: "Inhalers and nasal sprays used long-term" },
    { type: "item", text: "Skin creams applied around the eyelids" },
    { type: "item", text: "Injections in or around the eye" },
    { type: "para", text: "Our guide to [steroid eye drops for eye flu](link:14.3) explains why self-medicating with these drops is risky." },
    { type: "para", text: "Steroid drops are also used for allergy, particularly in children. Our guide to [anti-allergy eye drops](link:15.4) explains when they are used and why they need monitoring." },
    { type: "heading", text: "Steroid Route and Eye Pressure Risk" },
    {
      type: "table",
      text: "",
      head: ["Route", "Relative risk to eye pressure", "Comment"],
      rows: [
        ["Steroid eye drops", "Highest", "Risk rises with strength, frequency and duration"],
        ["Injections in or around the eye", "High", "Pressure monitoring is routine"],
        ["Tablets", "Moderate", "Longer courses carry more risk"],
        ["Inhalers and nasal sprays", "Lower", "Long-term, high-dose use deserves checks"],
        ["Skin creams near the eyelids", "Lower", "Depends on strength and how long it is used"],
      ],
    },
    { type: "heading", text: "What Are the Symptoms?" },
    { type: "para", text: "Usually none in the early stages. Pressure rises silently. Later symptoms, such as side vision loss, appear only after significant damage. Very high pressure can occasionally cause blurred vision, halos or eye ache." },
    { type: "heading", text: "How Is It Diagnosed?" },
    { type: "item", text: "Eye pressure measurement" },
    { type: "item", text: "Optic nerve examination" },
    { type: "item", text: "OCT scan of the nerve fibre layer" },
    { type: "item", text: "Visual field testing" },
    { type: "item", text: "Review of all current and past steroid use" },
    { type: "heading", text: "How Is It Treated?" },
    { type: "h3", text: "Reducing or Stopping the Steroid" },
    { type: "para", text: "In consultation with the prescribing doctor, the steroid may be reduced, switched to a lower-pressure-risk alternative or stopped. Never stop prescribed steroids suddenly without medical advice, especially tablets." },
    { type: "h3", text: "Pressure-Lowering Drops" },
    { type: "para", text: "Glaucoma drops can control pressure while the steroid is reduced or if it must continue." },
    { type: "h3", text: "Laser or Surgery" },
    { type: "para", text: "If pressure stays high despite drops, SLT or glaucoma surgery may be needed." },
    { type: "para", text: "Read more about [SLT laser](link:18.4)." },
    { type: "heading", text: "How to Protect Your Eyes" },
    { type: "item", text: "Use steroid eye drops only when prescribed after examination" },
    { type: "item", text: "Do not continue steroid drops beyond the advised duration" },
    { type: "item", text: "Check ingredients of combination drops before use" },
    { type: "item", text: "Have eye pressure checked regularly during long-term steroid treatment" },
    { type: "item", text: "Tell your eye doctor about all steroid medicines, including inhalers and creams" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Steroids can raise eye pressure in some people." },
    { type: "item", text: "The rise is silent and can damage the optic nerve." },
    { type: "item", text: "Eye drops carry the highest risk, but other routes matter too." },
    { type: "item", text: "Pressure often normalises after stopping, but damage is permanent." },
    { type: "item", text: "Regular pressure checks during steroid use prevent most harm." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on glaucoma types, read our [Types of Glaucoma guide](link:17.0). [Dr. Sachin Mungale](/doctors/sachin-mungale/), glaucoma specialist at [Mungale Eye Hospital](/contact-us/#book), can check your eye pressure if you use steroids long-term." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How soon can steroid eye drops raise eye pressure?",
        a: [
          { type: "para", text: "Pressure can begin to rise within a few weeks of starting steroid eye drops in susceptible people, though timing varies. Strong steroids and frequent dosing raise the risk sooner. That is why eye doctors usually check pressure during follow-up visits when steroid drops are prescribed for more than a short period." },
        ],
      },
      {
        q: "Will my eye pressure return to normal after stopping steroids?",
        a: [
          { type: "para", text: "In many people, pressure returns to normal within weeks of stopping or reducing the steroid. However, any optic nerve damage that occurred while pressure was high does not reverse. Some people continue to need glaucoma treatment, especially if they had other risk factors." },
        ],
      },
      {
        q: "Can asthma inhalers cause glaucoma?",
        a: [
          { type: "para", text: "Inhaled steroids carry a lower risk than eye drops, but long-term, high-dose use may raise eye pressure in some people. If you use steroid inhalers regularly, especially with a family history of glaucoma, periodic eye pressure checks are a sensible precaution." },
        ],
      },
      {
        q: "Are some steroid drops safer for eye pressure?",
        a: [
          { type: "para", text: "Some steroid drops, such as fluorometholone and loteprednol, are less likely to raise eye pressure than stronger ones. They are not risk-free, so monitoring is still needed. Your eye doctor will choose the most appropriate drop for your condition and check pressure during treatment." },
        ],
      },
      {
        q: "Should children on steroid drops have pressure checks?",
        a: [
          { type: "para", text: "Yes. Children can be strong steroid responders, and pressure may rise quickly. Children using steroid drops for conditions such as vernal keratoconjunctivitis should have regular eye pressure checks. Parents should ensure drops are used only as prescribed." },
        ],
      },
      ],
    },
  ];
