import type { BlogBlock } from "@/content/blog-bodies";

// Article 14.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Itching points towards allergy. Thick, coloured discharge points towards bacteria. Watery discharge, a gritty feeling and recent cold symptoms point towards a virus. Viral and bacterial forms spread easily; allergic conjunctivitis does not." },
      ],
    },
    { type: "para", text: "Viral conjunctivitis usually causes watery discharge and often follows a cold. Bacterial conjunctivitis tends to produce thick yellow or green discharge that sticks the eyelids together. Allergic conjunctivitis causes intense itching in both eyes and is not contagious. Because the signs overlap, an eye examination is the most reliable way to confirm the type." },
    { type: "heading", text: "Quick Comparison Table" },
    {
      type: "table",
      text: "",
      head: ["Clue", "Viral", "Bacterial", "Allergic"],
      rows: [
        ["Discharge", "Watery", "Thick, yellow or green", "Clear, stringy"],
        ["Itching", "Mild", "Mild", "Intense"],
        ["Recent cold", "Common", "Sometimes", "No"],
        ["Spreads to others", "Yes", "Yes", "No"],
      ],
    },
    { type: "heading", text: "Comparing the Three Types" },
    { type: "h3", text: "Viral Conjunctivitis" },
    { type: "item", text: "Discharge: watery or slightly sticky" },
    { type: "item", text: "Eyes: often starts in one eye, spreads to the other" },
    { type: "item", text: "Other clues: recent cold or sore throat, tender lump in front of the ear" },
    { type: "item", text: "Feeling: gritty, burning, sensitive to light" },
    { type: "item", text: "Contagious: yes, often for up to two weeks" },
    { type: "item", text: "Treatment: comfort care with cold compresses and lubricating drops; antibiotics do not help" },
    { type: "h3", text: "Bacterial Conjunctivitis" },
    { type: "item", text: "Discharge: thick, yellow or green, crusting on lashes" },
    { type: "item", text: "Eyes: one or both" },
    { type: "item", text: "Other clues: lids stuck together on waking" },
    { type: "item", text: "Feeling: irritation more than itching" },
    { type: "item", text: "Contagious: yes, until treatment starts working" },
    { type: "item", text: "Treatment: antibiotic drops or ointment if prescribed" },
    { type: "h3", text: "Allergic Conjunctivitis" },
    { type: "item", text: "Discharge: clear, watery, sometimes stringy" },
    { type: "item", text: "Eyes: almost always both" },
    { type: "item", text: "Other clues: sneezing, runny nose, seasonal pattern, known allergies" },
    { type: "item", text: "Feeling: intense itching" },
    { type: "item", text: "Contagious: no" },
    { type: "item", text: "Treatment: avoiding triggers, cold compresses, anti-allergy drops" },
    { type: "heading", text: "Why the Difference Matters" },
    { type: "para", text: "Using the wrong treatment can delay recovery. Antibiotics will not shorten viral eye flu. Allergy drops will not clear bacterial infection. And [steroid drops used without examination](link:14.3) can worsen some infections and raise eye pressure." },
    { type: "para", text: "Getting the type right also tells you whether you need to stay home and take precautions to protect family and colleagues. See [how long eye flu is contagious](link:14.2)." },
    { type: "heading", text: "Can It Be Something Other Than Conjunctivitis?" },
    { type: "para", text: "Yes. Red eyes can also come from dry eye, a [corneal ulcer](/blog/corneal-ulcer-symptoms-red-eye-emergency/), uveitis (inflammation inside the eye), a scratch on the cornea or a sudden rise in eye pressure. Warning signs that suggest something more serious include:" },
    { type: "item", text: "Eye pain rather than grittiness" },
    { type: "item", text: "Blurred vision that does not clear with blinking" },
    { type: "item", text: "Strong sensitivity to light" },
    { type: "item", text: "A white patch on the cornea" },
    { type: "item", text: "Redness concentrated around the coloured part of the eye" },
    { type: "item", text: "Headache, nausea or haloes around lights" },
    { type: "para", text: "Any of these need prompt examination by an eye doctor." },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an appointment if symptoms last more than a few days, get worse, affect a contact lens wearer, a newborn or someone with reduced immunity, or if you are unsure of the cause. A slit lamp examination usually confirms the type quickly." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Itching suggests allergy, coloured discharge suggests bacteria, watery discharge with a cold suggests a virus." },
    { type: "item", text: "Viral and bacterial forms are contagious; allergic is not." },
    { type: "item", text: "Each type needs different treatment." },
    { type: "item", text: "Pain, blurred vision and light sensitivity are warning signs." },
    { type: "item", text: "An eye examination confirms the diagnosis." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a complete overview of eye flu, read our [Conjunctivitis guide](link:14.0), or visit [Mungale Eye Hospital](/contact-us/#book), Vadodara, for an examination." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can allergic conjunctivitis turn into an infection?",
        a: [
          { type: "para", text: "Allergic conjunctivitis itself does not become an infection, but frequent rubbing of itchy eyes can introduce bacteria or irritate the surface. If discharge becomes thick and coloured or pain develops, an infection may have started separately. An eye examination will clarify what is happening." },
        ],
      },
      {
        q: "Does viral conjunctivitis need antibiotics?",
        a: [
          { type: "para", text: "No. Antibiotics do not work against viruses. Viral conjunctivitis usually clears by itself within one to three weeks. Cold compresses and lubricating drops ease symptoms. Your eye doctor may prescribe other treatment if the cornea becomes involved or symptoms are severe." },
        ],
      },
      {
        q: "Why does conjunctivitis start in one eye and spread?",
        a: [
          { type: "para", text: "Viral and bacterial conjunctivitis often begin in one eye and spread to the other through hand contact, towels or pillowcases. Careful handwashing and avoiding touching the eyes can sometimes prevent the second eye from being affected. Allergic conjunctivitis usually affects both eyes at the same time." },
        ],
      },
      {
        q: "Can children get all three types?",
        a: [
          { type: "para", text: "Yes. Children commonly get viral and bacterial conjunctivitis, especially in school settings, and allergic conjunctivitis is also frequent. Children with persistent itchy, ropy discharge in warm months may have vernal keratoconjunctivitis, a type of allergy that needs an eye specialist's care." },
        ],
      },
      {
        q: "How is the type of conjunctivitis confirmed?",
        a: [
          { type: "para", text: "An eye doctor examines the eye with a slit lamp, looks at the discharge, the inside of the eyelids and the cornea, and considers your symptoms and history. In unusual or severe cases, a swab may be sent to a laboratory. Most cases are diagnosed through examination alone." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[CDC: Pink eye causes and how it spreads](https://www.cdc.gov/conjunctivitis/causes/index.html)" },
  ];
