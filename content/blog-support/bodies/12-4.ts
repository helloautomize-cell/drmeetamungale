import type { BlogBlock } from "@/content/blog-bodies";

// Article 12.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Most wearers benefit from anti-glare (anti-reflective) coating. High-index lenses are worth it mainly for stronger prescriptions. Polycarbonate lenses are recommended for children, sports and anyone who needs extra eye protection." },
      ],
    },
    { type: "para", text: "Anti-glare coating reduces reflections, high-index lenses make strong prescriptions thinner and lighter, and polycarbonate lenses offer superior impact resistance. Each solves a different problem. Knowing which problem you actually have helps you avoid paying for features you do not need." },
    { type: "heading", text: "What Does Anti-Glare Coating Do?" },
    { type: "para", text: "Anti-glare coating, also called anti-reflective (AR) coating, is a set of very thin layers applied to the lens surface. It reduces the light that bounces off the lens." },
    { type: "h3", text: "Benefits" },
    { type: "item", text: "Less glare and halos from headlights during night driving" },
    { type: "item", text: "Fewer reflections from screens and overhead lights" },
    { type: "item", text: "Clearer appearance, so others see your eyes rather than reflections" },
    { type: "item", text: "Slightly more light reaching the eye, improving contrast" },
    { type: "h3", text: "Considerations" },
    { type: "para", text: "AR-coated lenses show smudges more clearly and need gentle cleaning with a microfibre cloth. Heat, such as leaving glasses on a car dashboard, can damage the coating." },
    { type: "heading", text: "What Are High-Index Lenses?" },
    { type: "para", text: "High-index lenses are made from plastics that bend light more efficiently than standard material. That means the same power can be achieved with a thinner, lighter lens." },
    { type: "h3", text: "Who Benefits Most?" },
    { type: "item", text: "People with moderate to high myopia, where standard lens edges look thick" },
    { type: "item", text: "People with high hyperopia, where lens centres bulge" },
    { type: "item", text: "Those choosing larger or rimless frames" },
    { type: "para", text: "For low prescriptions, the difference in thickness is small, so the extra cost may not be justified." },
    { type: "h3", text: "Points to Know" },
    { type: "para", text: "Higher-index materials can show slightly more colour fringing at the edges for some people. AR coating is strongly recommended with high-index lenses because they reflect more light." },
    { type: "heading", text: "What Are Polycarbonate Lenses?" },
    { type: "para", text: "Polycarbonate is a tough, lightweight material with very high impact resistance. It also blocks UV naturally." },
    { type: "h3", text: "Who Should Choose Polycarbonate?" },
    { type: "item", text: "Children, who are active and prone to knocks" },
    { type: "item", text: "People playing sports" },
    { type: "item", text: "People with useful vision in only one eye, where protecting the better eye is a priority" },
    { type: "item", text: "Workers in environments where flying particles are possible" },
    { type: "h3", text: "Points to Know" },
    { type: "para", text: "Polycarbonate scratches more easily than some other materials, so a scratch-resistant coat is usually included. Its optical clarity is good for most people, though some with strong prescriptions notice slight edge distortion." },
    { type: "heading", text: "Quick Comparison" },
    {
      type: "table",
      text: "",
      head: ["Option", "Main benefit", "Most useful for", "Trade-off"],
      rows: [
        ["Anti-glare coating", "Fewer reflections, better contrast", "Night driving, screen work, nearly all wearers", "Shows smudges; needs gentle cleaning"],
        ["High-index lens", "Thinner and lighter lens", "Moderate to high prescriptions", "Higher cost; benefit small for low powers"],
        ["Polycarbonate lens", "High impact resistance, built-in UV block", "Children, sport, one-eyed patients, safety", "Scratches more easily without a hard coat"],
      ],
    },
    { type: "heading", text: "How to Decide What You Need" },
    { type: "para", text: "Ask yourself:" },
    { type: "item", text: "Is my prescription strong? Consider high-index." },
    { type: "item", text: "Do I drive at night or work on screens? AR coating helps." },
    { type: "item", text: "Is safety a priority? Choose polycarbonate." },
    { type: "para", text: "Your optician can show you samples and estimate lens thickness for your exact prescription and frame." },
    { type: "heading", text: "Glare That Is Not About Lenses" },
    { type: "para", text: "Increasing glare and halos at night can be a sign of early [cataract](/answers/cloudy-vision-glare-cataract-when-surgery/) or corneal problems rather than your glasses. If glare worsens despite new lenses with AR coating, have a full eye examination." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Anti-glare coating benefits nearly all wearers." },
    { type: "item", text: "High-index lenses suit stronger prescriptions." },
    { type: "item", text: "Polycarbonate is the safest choice for children and sport." },
    { type: "item", text: "Persistent glare may signal cataract and needs checking." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "To compare all lens designs and coatings, read our [Spectacle Lenses guide](link:12.0). Our team at [Mungale Eye Hospital](/contact-us/#book) can recommend the right combination for your eyes." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is anti-glare coating the same as blue light coating?",
        a: [
          { type: "para", text: "No. Anti-glare coating reduces reflections across visible light to improve clarity and comfort. Blue light coatings filter a portion of blue-violet light. Some lenses combine both. Anti-glare coating has a clear benefit for night driving and screen work, while blue light filtering has more limited evidence." },
        ],
      },
      {
        q: "Are high-index lenses worth it for a low prescription?",
        a: [
          { type: "para", text: "For low prescriptions, standard lenses are already thin, so high-index lenses offer only a small improvement in thickness and weight. The extra cost is often hard to justify. They become more worthwhile as your prescription increases or if you choose a large or rimless frame." },
        ],
      },
      {
        q: "Why are polycarbonate lenses recommended for children?",
        a: [
          { type: "para", text: "Polycarbonate is highly impact-resistant and lightweight, which makes it safer for active children who may bump or drop their glasses. It also blocks UV naturally. Combined with a sturdy, well-fitted frame, it offers good protection during play and sport." },
        ],
      },
      {
        q: "Can anti-glare coating come off?",
        a: [
          { type: "para", text: "Anti-glare coatings can wear, crack or peel over time, especially if exposed to heat or cleaned with rough materials. Using a microfibre cloth, lens cleaner or mild soap and water, and storing glasses in a case helps the coating last longer." },
        ],
      },
      {
        q: "Why do I still see glare at night with anti-glare glasses?",
        a: [
          { type: "para", text: "Anti-glare coating reduces reflections from the lens itself, but glare can also come from inside the eye. Early cataract, corneal irregularities and dry eye can all cause halos and glare. If symptoms persist, an eye examination can identify the cause." },
        ],
      },
      ],
    },
  ];
