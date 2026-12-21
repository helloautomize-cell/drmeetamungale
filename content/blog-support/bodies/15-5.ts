import type { BlogBlock } from "@/content/blog-bodies";

// Article 15.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Know your trigger season, start preventive anti-allergy drops if your eye doctor recommends them, wear wraparound sunglasses outdoors, wash your face after coming in and avoid rubbing. For Holi, use natural colours, protect your eyes and rinse gently with clean water if colour gets in." },
      ],
    },
    { type: "para", text: "Seasonal eye allergies are flare-ups of itchy, red, watery eyes triggered by allergens that rise at certain times of year, such as pollen in spring, mould after the monsoon and dust in dry winter months. Festivals like Holi and Diwali add colour powders and smoke. Planning ahead with protective habits and preventive drops can make these seasons much more comfortable." },
    { type: "heading", text: "Allergy Triggers Through the Year in Gujarat" },
    { type: "h3", text: "Spring (February to April)" },
    { type: "para", text: "Tree and grass pollen rise. Hot, dry winds carry pollen and dust. Holi falls in this season, adding colour powders." },
    { type: "h3", text: "Summer (April to June)" },
    { type: "para", text: "Heat, sunlight and dust trigger allergic flares, particularly vernal keratoconjunctivitis in children." },
    { type: "h3", text: "Monsoon (July to September)" },
    { type: "para", text: "Humidity encourages mould and dust mites indoors. Eye flu outbreaks also occur, which can be mistaken for allergy." },
    { type: "h3", text: "Post-Monsoon and Festive Season (October to November)" },
    { type: "para", text: "Weed pollen, construction dust and firecracker smoke during Diwali can irritate eyes." },
    { type: "h3", text: "Winter (December to January)" },
    { type: "para", text: "Dry air and dust can worsen both allergies and dry eye." },
    { type: "heading", text: "Allergy Seasons at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Season", "Common triggers", "Practical step"],
      rows: [
        ["Spring", "Pollen, dust, Holi colours", "Sunglasses outdoors; preventive drops if advised"],
        ["Summer", "Heat, sunlight, dust (VKC flares in children)", "Caps and wraparound glasses; keep up prescribed drops"],
        ["Monsoon", "Mould, dust mites; eye flu also common", "Dry damp areas; see a doctor if one eye turns sticky"],
        ["Post-monsoon and Diwali", "Weed pollen, construction dust, smoke", "Wash face after being outdoors; avoid crowded smoke"],
        ["Winter", "Dry air, dust", "Lubricating drops; humidity and clean filters indoors"],
      ],
    },
    { type: "heading", text: "Holi and Your Eyes" },
    { type: "para", text: "Some synthetic Holi colours have been found to contain industrial dyes, metallic compounds or abrasive particles. These can cause:" },
    { type: "item", text: "Allergic conjunctivitis with itching and swelling" },
    { type: "item", text: "Chemical irritation and burning" },
    { type: "item", text: "Corneal abrasion from rough particles" },
    { type: "item", text: "Infections if the eye is rubbed with dirty hands" },
    { type: "h3", text: "Protecting Your Eyes During Holi" },
    { type: "item", text: "Choose natural, skin-safe colours" },
    { type: "item", text: "Wear sunglasses or protective glasses" },
    { type: "item", text: "Keep colour away from the eyes. If you use oil or cream on the face, keep it around, not in, the eyes" },
    { type: "item", text: "Avoid contact lenses during play" },
    { type: "item", text: "Do not rub your eyes if colour gets in" },
    { type: "h3", text: "If Colour Gets Into Your Eye" },
    { type: "item", text: "Rinse gently with plenty of clean, cool water for several minutes" },
    { type: "item", text: "Do not rub" },
    { type: "item", text: "Remove contact lenses if wearing them" },
    { type: "item", text: "See an eye doctor if pain, redness, blurred vision or light sensitivity persist" },
    { type: "para", text: "If colour or any chemical causes intense pain, follow the first aid steps in our [guide to chemical splashes in the eye](link:16.1) and seek urgent care." },
    { type: "heading", text: "Everyday Tips During Allergy Season" },
    { type: "item", text: "Keep windows closed on windy, high-pollen days" },
    { type: "item", text: "Wear wraparound sunglasses and a cap outdoors" },
    { type: "item", text: "Wash face, hands and hair after outdoor activities" },
    { type: "item", text: "Change and wash pillowcases often" },
    { type: "item", text: "Use preservative-free lubricating drops to rinse allergens" },
    { type: "item", text: "Start mast cell stabiliser drops before your usual allergy season if advised" },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "See an eye doctor if symptoms are not controlled with simple measures, return every year with the same intensity, affect your child's daily life or come with blurred vision or pain. Persistent rubbing should prompt a corneal check for early keratoconus." },
    { type: "para", text: "Our article on [anti-allergy eye drops](link:15.4) explains how preventive drops work. Our guide to [conjunctivitis (eye flu)](link:14.0) helps you tell allergy from infection, and [common allergy triggers in Indian homes](link:15.1) covers year-round triggers." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Seasonal eye allergies follow pollen, dust and mould cycles." },
    { type: "item", text: "Holi colours and Diwali smoke are common festival triggers." },
    { type: "item", text: "Protective glasses and gentle rinsing help during festivals." },
    { type: "item", text: "Preventive drops can reduce seasonal flares." },
    { type: "item", text: "Pain or blurred vision needs prompt examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full overview of allergy types and treatment, read our [Eye Allergies guide](link:15.0). [Mungale Eye Hospital](/contact-us/#book) in Kothi, Vadodara, can help you plan treatment ahead of your allergy season." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Why do my eye allergies get worse in spring?",
        a: [
          { type: "para", text: "Spring brings higher levels of tree and grass pollen, carried by warm, dry winds. In Gujarat, dust adds to the problem. These allergens trigger itching and redness in sensitive people. Starting preventive drops before the season and limiting outdoor exposure on windy days can help." },
        ],
      },
      {
        q: "What should I do if Holi colour gets in my eye?",
        a: [
          { type: "para", text: "Rinse the eye gently with plenty of clean, cool water for several minutes and avoid rubbing. Remove contact lenses if you wear them. If pain, redness, blurred vision or light sensitivity continue after rinsing, see an eye doctor promptly, as particles may have scratched the cornea." },
        ],
      },
      {
        q: "Are natural Holi colours safe for the eyes?",
        a: [
          { type: "para", text: "Natural, plant-based colours are generally gentler than synthetic ones, but any powder can irritate the eyes if it gets in. Protective glasses, avoiding contact lenses during play and gentle rinsing remain sensible precautions, even with natural colours." },
        ],
      },
      {
        q: "Can I take allergy drops before allergy season starts?",
        a: [
          { type: "para", text: "Yes, if your eye doctor recommends it. Mast cell stabiliser and dual-action drops work best when started a week or two before your usual allergy season. This helps reduce the severity of symptoms once allergen levels rise." },
        ],
      },
      {
        q: "Is it allergy or eye flu during the monsoon?",
        a: [
          { type: "para", text: "Both are common in the monsoon. Allergy usually causes itching in both eyes with watery discharge and no fever. Eye flu often starts in one eye, causes grittiness and stickiness and spreads to others. An eye examination can confirm the cause and guide treatment." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[ACAAI: Eye allergy](https://acaai.org/allergies/allergic-conditions/eye-allergy/)" },
  ];
