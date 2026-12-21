import type { BlogBlock } from "@/content/blog-bodies";

// Article 16.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Rinse first, travel second. Hold the eyelids open and pour gentle, steady water across the eye from the inner corner outward. Remove contact lenses if they come out easily. Avoid rubbing and avoid trying to neutralise the chemical. Take the chemical's name or container to the doctor." },
      ],
    },
    { type: "para", text: "If a chemical splashes into your eye, start rinsing with clean water immediately and keep going for at least 15 to 20 minutes. Do not wait to find saline, an eye wash or a doctor before you begin. The faster and longer you rinse, the less damage the chemical can do. After rinsing, go straight to an eye doctor or emergency department." },
    { type: "heading", text: "Why Are Chemical Eye Injuries So Urgent?" },
    { type: "para", text: "Chemicals can damage the cornea and conjunctiva within seconds and keep injuring tissue as long as they remain on the eye." },
    { type: "item", text: "Alkalis, such as lime (chuna), cement, plaster, ammonia, drain cleaners and some detergents, penetrate tissue deeply and can damage structures inside the eye. They are often the most serious." },
    { type: "item", text: "Acids, such as toilet cleaners, battery acid and some industrial chemicals, tend to stay more on the surface but can still cause significant burns." },
    { type: "item", text: "Irritants, such as soaps, shampoos and some sprays, usually cause temporary stinging." },
    { type: "heading", text: "Step-by-Step First Aid" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Start rinsing at once. Use the nearest clean water source: a tap, shower, bottled water or saline."],
        ["Hold the eyelids open. The eye will want to close. Gently hold lids apart with clean fingers, or ask someone to help."],
        ["Rinse for at least 15 to 20 minutes. For strong alkalis like lime or cement, longer rinsing is often needed."],
        ["Direct water away from the other eye. Tilt your head so water runs from the inner corner outward."],
        ["Remove contact lenses if they come out with rinsing. Do not delay rinsing to remove them."],
        ["Seek urgent care. Go to an eye doctor or emergency department after rinsing, even if the eye feels better."],
      ],
    },
    { type: "heading", text: "The First 15 Minutes at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Time", "What to do"],
      rows: [
        ["Right away", "Start rinsing with the nearest clean water; do not search for saline"],
        ["First few minutes", "Hold the eyelids open; let water run from the inner corner outward"],
        ["Throughout", "Keep rinsing; take out lenses if they come out easily; do not rub"],
        ["At least 15 to 20 minutes", "Longer for lime, cement and other alkalis"],
        ["After rinsing", "Go to an eye doctor or emergency department, even if the eye feels better"],
      ],
    },
    { type: "heading", text: "What Not to Do" },
    { type: "item", text: "Do not rub the eye" },
    { type: "item", text: "Do not apply milk, ghee, oil, honey or home remedies" },
    { type: "item", text: "Do not try to neutralise acid with alkali or vice versa" },
    { type: "item", text: "Do not apply a tight patch" },
    { type: "item", text: "Do not stop rinsing early because the pain eases" },
    { type: "para", text: "If the splash came from fireworks, see [firecracker eye injuries during Diwali](link:16.4)." },
    { type: "heading", text: "What Happens at the Eye Hospital?" },
    { type: "para", text: "The eye doctor will:" },
    { type: "item", text: "Check the eye's pH and continue irrigation until it is normal" },
    { type: "item", text: "Remove any trapped particles, especially lime or cement grains under the eyelids" },
    { type: "item", text: "Assess the cornea and conjunctiva with a slit lamp and fluorescein dye" },
    { type: "item", text: "Prescribe antibiotic, lubricating and anti-inflammatory drops" },
    { type: "item", text: "Monitor eye pressure and healing over the following days and weeks" },
    { type: "para", text: "Severe chemical burns may need procedures to support healing of the eye surface, such as amniotic membrane grafting." },
    { type: "heading", text: "Common Household Sources of Chemical Eye Injuries" },
    { type: "item", text: "Toilet and drain cleaners" },
    { type: "item", text: "Lime used in paan or construction" },
    { type: "item", text: "Cement and plaster" },
    { type: "item", text: "Bleach and floor cleaners" },
    { type: "item", text: "Car battery acid" },
    { type: "item", text: "Hair dyes and relaxers" },
    { type: "item", text: "Some synthetic festival colours" },
    { type: "para", text: "Holi colours can also irritate the eyes. See [seasonal eye allergies and Holi colours](link:15.5)." },
    { type: "heading", text: "How to Prevent Chemical Splashes" },
    { type: "item", text: "Wear glasses or goggles when using strong cleaners" },
    { type: "item", text: "Keep chemicals in original, labelled containers" },
    { type: "item", text: "Store them out of children's reach" },
    { type: "item", text: "Never mix cleaning products" },
    { type: "item", text: "Use eye protection at construction and industrial sites" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Rinse immediately with clean water for at least 15 to 20 minutes." },
    { type: "item", text: "Alkali injuries such as lime and cement are often the most serious." },
    { type: "item", text: "Do not rub or apply home remedies." },
    { type: "item", text: "Seek urgent eye care after rinsing." },
    { type: "item", text: "Eye protection prevents most chemical injuries." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more guidance on eye emergencies, read our [Eye Injury First Aid guide](link:16.0). For urgent eye care in Vadodara, [Mungale Eye Hospital](/contact-us/#book)'s emergency contact is +91 97233 11209." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I use tap water to rinse a chemical out of my eye?",
        a: [
          { type: "para", text: "Yes. Clean tap water is perfectly suitable for emergency rinsing and should be used immediately. Waiting to find saline or a special solution wastes valuable time. Start rinsing with whatever clean water is closest, then seek urgent care." },
        ],
      },
      {
        q: "How long should I rinse my eye after a chemical splash?",
        a: [
          { type: "para", text: "Rinse for at least 15 to 20 minutes. For alkali chemicals such as lime, cement or drain cleaners, longer rinsing may be needed. At the hospital, the doctor will test the eye's pH and continue irrigation until it returns to normal." },
        ],
      },
      {
        q: "Why is lime (chuna) so dangerous for the eyes?",
        a: [
          { type: "para", text: "Lime is a strong alkali. Alkalis penetrate eye tissue quickly and can continue damaging deeper structures after contact. Lime particles can also lodge under the eyelids and keep releasing chemicals. Immediate rinsing and removal of particles by an eye doctor are essential." },
        ],
      },
      {
        q: "Should I go to the doctor if my eye feels fine after rinsing?",
        a: [
          { type: "para", text: "Yes. Some chemical injuries, especially from alkalis, may not cause severe pain immediately but still damage the eye. An eye doctor can check pH, look for trapped particles and assess the cornea. Early treatment improves healing and reduces complications." },
        ],
      },
      {
        q: "Is shampoo in the eye a chemical injury?",
        a: [
          { type: "para", text: "Shampoo and soap usually cause temporary irritation rather than serious injury. Rinsing with clean water normally relieves symptoms. If pain, redness or blurred vision continue after rinsing, see an eye doctor to make sure the cornea is not scratched or inflamed." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[Mayo Clinic: Chemical splash in the eye, first aid](https://www.mayoclinic.org/first-aid/first-aid-eye-emergency/basics/art-20056647)" },
    { type: "item", text: "[Better Health Channel: Eye injuries, chemical burns](https://www.betterhealth.vic.gov.au/health/ConditionsAndTreatments/eye-injuries-chemical-burns)" },
  ];
