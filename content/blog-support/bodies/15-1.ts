import type { BlogBlock } from "@/content/blog-bodies";

// Article 15.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "If both eyes itch, look red and water, and you also sneeze or have a runny nose, allergy is the likely cause. Reducing exposure to triggers, using cold compresses and lubricating drops, and using anti-allergy drops recommended by an eye doctor usually help. Avoid rubbing, which makes itching worse." },
      ],
    },
    { type: "para", text: "Itchy eyes are most often caused by allergies, where the eye reacts to dust mites, pollen, pet dander, mould or smoke. Other common causes include dry eye, blepharitis (inflamed eyelid margins) and sensitivity to eye drops or cosmetics. Identifying the trigger is the first step to lasting relief." },
    { type: "heading", text: "Common Allergy Triggers at Home" },
    { type: "h3", text: "Dust and Dust Mites" },
    { type: "para", text: "Dust mites live in mattresses, pillows, curtains, carpets and soft toys. Their droppings are a major indoor allergen and can cause year-round itching." },
    { type: "h3", text: "Pollen" },
    { type: "para", text: "Pollen from trees, grasses and weeds peaks at certain times of year, often in spring and after the monsoon. Open windows and ceiling fans can bring pollen indoors." },
    { type: "para", text: "Our article on [seasonal eye allergies](link:15.5) shows how triggers change through the year." },
    { type: "h3", text: "Mould" },
    { type: "para", text: "Damp walls and corners during and after the monsoon encourage mould growth. Mould spores are a common trigger." },
    { type: "h3", text: "Pet Dander" },
    { type: "para", text: "Tiny skin flakes from cats and dogs can cause itching, even in homes where the pet does not enter the bedroom." },
    { type: "h3", text: "Smoke and Fumes" },
    { type: "para", text: "Incense sticks, mosquito coils, cooking smoke, cigarette smoke and vehicle pollution irritate the eyes and can worsen allergies." },
    { type: "h3", text: "Cosmetics and Kajal" },
    { type: "para", text: "Eye makeup, kajal, hair dye and skin creams can cause contact allergy around the eyes." },
    { type: "h3", text: "Eye Drops" },
    { type: "para", text: "Some people react to preservatives in eye drops, causing itching and redness that worsen with continued use." },
    { type: "heading", text: "Other Causes of Itchy Eyes" },
    { type: "h3", text: "Dry Eye" },
    { type: "para", text: "Dry eye can cause itching along with burning and grittiness. Long screen hours and air conditioning contribute. Our guide to [burning, gritty or watery eyes](/answers/burning-gritty-watery-eyes-dry-eye/) explains more." },
    { type: "h3", text: "Blepharitis" },
    { type: "para", text: "Inflammation of the eyelid margins causes itchy, crusty lids, especially in the morning." },
    { type: "h3", text: "Contact Lens Problems" },
    { type: "para", text: "Deposits on lenses can trigger allergic reactions under the upper eyelid." },
    { type: "heading", text: "Itchy Eyes: Allergy or Something Else?" },
    {
      type: "table",
      text: "",
      head: ["Clue", "Allergy", "Dry eye", "Blepharitis", "Lens problem"],
      rows: [
        ["Main feeling", "Intense itch", "Burning, grittiness", "Itchy, crusty lid edges", "Itch and mucus under the lid"],
        ["Both eyes?", "Usually", "Usually", "Usually", "Often"],
        ["Sneezing or runny nose", "Common", "No", "No", "No"],
        ["Worse at", "Pollen season, bedding, dust", "End of the day, screens, air conditioning", "Morning", "Late in the day, after long wear"],
        ["Usual first step", "Trigger control and anti-allergy drops", "Lubricating drops, screen breaks", "Lid hygiene", "Stop lens wear and see your doctor"],
      ],
    },
    { type: "heading", text: "Simple Ways to Reduce Triggers" },
    { type: "item", text: "Wash bedding weekly in hot water and dry it in sunlight" },
    { type: "item", text: "Use dust-mite-proof covers for pillows and mattresses" },
    { type: "item", text: "Vacuum or damp-mop instead of dry sweeping" },
    { type: "item", text: "Fix leaks and damp patches to control mould" },
    { type: "item", text: "Keep pets out of bedrooms" },
    { type: "item", text: "Avoid incense and mosquito coils near sleeping areas" },
    { type: "item", text: "Wash face and hands after coming indoors" },
    { type: "heading", text: "Quick Relief at Home" },
    { type: "item", text: "Apply a clean cold compress to closed eyes" },
    { type: "item", text: "Use preservative-free lubricating drops" },
    { type: "item", text: "Avoid rubbing your eyes" },
    { type: "item", text: "Remove contact lenses and wear glasses during flare-ups" },
    { type: "para", text: "Our guide to [anti-allergy eye drops](link:15.4) explains which drops suit which symptoms, and why [rubbing the eyes](link:15.3) makes the itch worse." },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an appointment if itching persists despite these steps, if your child rubs their eyes constantly or if you notice blurred vision or light sensitivity. Seek prompt care for eye pain or reduced vision. Persistent rubbing in children should prompt screening for [early keratoconus](/blog/early-signs-keratoconus-corneal-topography/)." },
    { type: "para", text: "Children whose itching is severe, with thick stringy discharge, may have [vernal keratoconjunctivitis](link:15.2), which needs specialist care." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Allergy is the most common cause of itchy eyes." },
    { type: "item", text: "Dust mites, pollen, mould, pets and smoke are frequent triggers." },
    { type: "item", text: "Dry eye and blepharitis can also cause itching." },
    { type: "item", text: "Reducing exposure and avoiding rubbing help a lot." },
    { type: "item", text: "Persistent itching deserves an eye examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full view of allergy types and treatments, read our [Eye Allergies guide](link:15.0), or visit [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Why do my eyes itch more at night?",
        a: [
          { type: "para", text: "Lying in bed brings you into close contact with dust mites in pillows and mattresses. Pollen on hair and skin can transfer to bedding. Dry indoor air from fans or air conditioning may also add to irritation. Washing bedding regularly and showering before bed can help." },
        ],
      },
      {
        q: "Can itchy eyes be a sign of dry eye?",
        a: [
          { type: "para", text: "Yes. Dry eye can cause itching along with burning, grittiness and watering. It is common in people with long screen hours or who work in air-conditioned rooms. If anti-allergy drops do not help, a dry eye evaluation may identify the cause." },
        ],
      },
      {
        q: "Is it safe to wash my eyes with water when they itch?",
        a: [
          { type: "para", text: "Splashing clean water on closed eyes or using a cold compress can soothe itching. For everyday itching, avoid washing inside the eye repeatedly with tap water, especially if you wear contact lenses. (After a chemical splash, rinse at once with tap water; see our [eye injury first aid guide](link:16.0).) Preservative-free artificial tears are a gentler way to rinse allergens from the eye surface." },
        ],
      },
      {
        q: "Can kajal cause itchy eyes?",
        a: [
          { type: "para", text: "Kajal and eye cosmetics can cause allergic or irritant reactions, leading to itchy, red or swollen eyelids. Sharing or using old products also carries infection risk. If itching starts after using a product, stop it and see whether symptoms settle." },
        ],
      },
      {
        q: "Why does my child rub their eyes all the time?",
        a: [
          { type: "para", text: "Frequent rubbing in children often points to allergy, tiredness or a vision problem. Persistent rubbing can stress the cornea and is linked with keratoconus. An eye examination can find the cause and suggest treatment to control itching and protect the eyes." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: Eye allergies](https://www.aao.org/eye-health/diseases/allergies)" },
  ];
