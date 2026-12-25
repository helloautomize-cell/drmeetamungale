import type { BlogBlock } from "@/content/blog-bodies";

// Article 17.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Narrow angles are found through gonioscopy during an eye examination. If your angles are significantly narrow, your eye doctor may recommend LPI as a preventive step. It takes a few minutes per eye, is done with numbing drops and usually allows you to return to normal activities the same or next day." },
      ],
    },
    { type: "para", text: "Narrow angles mean the space between the iris and the cornea, where fluid drains from the eye, is smaller than usual. This raises the risk of angle-closure glaucoma, including sudden painful attacks. Laser peripheral iridotomy (LPI) is a quick outpatient procedure that creates a tiny opening in the iris, helping fluid flow and reducing the chance of the angle closing." },
    { type: "heading", text: "What Are Narrow Angles?" },
    { type: "para", text: "Fluid inside the eye drains through the angle where the iris meets the cornea. In some eyes, the iris sits further forward, making the angle narrow. If it closes completely, fluid cannot drain and pressure rises." },
    { type: "h3", text: "Who Is More Likely to Have Narrow Angles?" },
    { type: "item", text: "People who are long-sighted (hyperopic)" },
    { type: "item", text: "People of Asian descent, including Indians" },
    { type: "item", text: "Older adults, especially as the natural lens thickens with cataract" },
    { type: "item", text: "Women" },
    { type: "item", text: "Those with a family history of angle-closure" },
    { type: "heading", text: "Why Do Narrow Angles Matter?" },
    { type: "para", text: "Narrow angles may lead to:" },
    { type: "item", text: "Acute angle-closure: a sudden pressure spike causing severe eye pain, headache, blurred vision, halos, redness, nausea and vomiting. This is an emergency." },
    { type: "item", text: "Chronic angle-closure: gradual closure causing silent optic nerve damage." },
    { type: "para", text: "Certain situations can trigger closure in narrow angles, including dim light, pupil-dilating eye drops and some medicines for colds, allergies, depression or bladder problems." },
    { type: "para", text: "Medicines are only one trigger of raised pressure. Steroids are another, as described in our article on [steroid-induced glaucoma](link:17.3)." },
    { type: "heading", text: "From Narrow Angle to Angle-Closure Glaucoma: The Stages" },
    {
      type: "table",
      text: "",
      head: ["Stage", "What the doctor finds", "Usual approach"],
      rows: [
        ["Narrow angle (angle-closure suspect)", "Narrow angle, normal pressure, healthy nerve", "Discuss LPI and monitor"],
        ["Primary angle closure", "Angle touching the iris, raised pressure or adhesions, no nerve damage", "LPI and closer follow-up"],
        ["Primary angle-closure glaucoma", "Angle closure with optic nerve damage", "LPI plus pressure-lowering treatment"],
        ["Acute angle-closure attack", "Sudden high pressure with pain, halos and nausea", "Emergency treatment"],
      ],
    },
    { type: "heading", text: "What Is Laser Peripheral Iridotomy?" },
    { type: "para", text: "LPI uses a laser to make a very small hole in the outer part of the iris, usually hidden under the upper eyelid. This gives fluid an alternative path from behind the iris to the front, allowing the iris to fall back and the angle to open more." },
    { type: "heading", text: "What Happens During LPI?" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Drops are used to constrict the pupil and numb the eye."],
        ["A special contact lens is placed on the eye to focus the laser."],
        ["The laser makes a small opening in the iris. You may hear clicking and feel brief pinching."],
        ["The procedure takes a few minutes per eye."],
        ["Eye pressure is checked afterwards."],
      ],
    },
    { type: "heading", text: "What to Expect After LPI" },
    { type: "item", text: "Mild blurring, ache or light sensitivity for a short time" },
    { type: "item", text: "Anti-inflammatory drops for a few days" },
    { type: "item", text: "A follow-up visit to check pressure and confirm the opening" },
    { type: "para", text: "A small number of people notice a line of light or glare, which often fades with time." },
    { type: "heading", text: "Does LPI Cure Glaucoma?" },
    { type: "para", text: "LPI reduces the risk of angle-closure but does not cure existing glaucoma. Some people still need eye drops or further treatment afterwards. In people with cataract and narrow angles, cataract surgery can also widen the angle significantly." },
    { type: "heading", text: "When to Seek Emergency Care" },
    { type: "para", text: "If you have narrow angles and experience sudden eye pain, headache, blurred vision, halos around lights, redness or nausea, seek emergency eye care immediately." },
    { type: "para", text: "Our article on [what an acute glaucoma attack is](/blog/acute-glaucoma-attack-symptoms-emergency-care/) describes the warning signs." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Narrow angles raise the risk of angle-closure glaucoma." },
    { type: "item", text: "Gonioscopy detects narrow angles." },
    { type: "item", text: "LPI is a quick laser that helps prevent angle-closure." },
    { type: "item", text: "It does not cure existing glaucoma, so follow-up continues." },
    { type: "item", text: "Sudden eye pain with halos is an emergency." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on glaucoma types, read our [Types of Glaucoma guide](link:17.0). Glaucoma laser treatments at [Mungale Eye Hospital](/contact-us/#book) are performed by [Dr. Sachin Mungale](/doctors/sachin-mungale/)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is laser peripheral iridotomy painful?",
        a: [
          { type: "para", text: "Most people feel only brief pinching or a mild ache during LPI, as the eye is numbed with drops. Afterwards, a mild headache or eye ache may last a few hours. Simple pain relief usually helps. Serious discomfort is uncommon and should be reported to your eye doctor." },
        ],
      },
      {
        q: "Do I need LPI in both eyes?",
        a: [
          { type: "para", text: "Narrow angles usually affect both eyes, so LPI is often done in both, sometimes on the same day or on separate visits. Your eye doctor will decide based on gonioscopy findings in each eye and your overall risk." },
        ],
      },
      {
        q: "Can I drive after laser iridotomy?",
        a: [
          { type: "para", text: "Vision may be blurry for a short time after LPI due to drops and the procedure itself. It is safer to arrange for someone to drive you home. Many people can resume driving by the next day once vision is clear." },
        ],
      },
      {
        q: "Will I still need glaucoma drops after LPI?",
        a: [
          { type: "para", text: "It depends. If you had narrow angles without glaucoma, LPI may be all that is needed, with regular monitoring. If you already had raised pressure or nerve damage, drops or other treatment may still be required. Your doctor will reassess pressure after the procedure." },
        ],
      },
      {
        q: "Are there medicines I should avoid with narrow angles?",
        a: [
          { type: "para", text: "Some medicines can widen the pupil and trigger angle-closure in people with narrow angles, including certain cold and allergy medicines, antidepressants and bladder medicines. Always tell your doctors and pharmacist that you have narrow angles. After a successful LPI, this risk is reduced." },
        ],
      },
      ],
    },
  ];
