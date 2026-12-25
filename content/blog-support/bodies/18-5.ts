import type { BlogBlock } from "@/content/blog-bodies";

// Article 18.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Stay active, use your drops consistently, keep caffeine moderate, avoid prolonged head-down positions, protect your eyes during sport and have your vision assessed for driving. Tell your eye doctor about any new medicines." },
      ],
    },
    { type: "para", text: "Most people with glaucoma can live full, active lives. Regular exercise is generally good for eye health, moderate tea or coffee is usually fine and many people continue to drive safely. A few activities, such as certain head-down yoga poses, may temporarily raise eye pressure and are worth discussing with your eye doctor. Consistent treatment and regular checks matter most." },
    { type: "heading", text: "Exercise" },
    { type: "para", text: "Regular aerobic exercise, such as brisk walking, cycling or swimming, may help lower eye pressure modestly and supports blood flow and general health. It is generally encouraged for people with glaucoma." },
    { type: "para", text: "Points to keep in mind:" },
    { type: "item", text: "Heavy weightlifting with breath-holding may briefly raise eye pressure. Breathe steadily during lifts." },
    { type: "item", text: "Wear protective eyewear for racquet and ball sports to avoid injury." },
    { type: "item", text: "Swimming goggles that press tightly around the eyes may raise pressure slightly in some people; choose well-fitted ones." },
    { type: "heading", text: "Yoga" },
    { type: "para", text: "Many yoga practices are beneficial for relaxation and fitness. However, head-down or inverted poses such as headstands (shirshasana), shoulder stands and prolonged downward dog can raise eye pressure while held. People with glaucoma are usually advised to avoid or limit these positions." },
    { type: "para", text: "Breathing exercises, meditation and gentle stretching are generally safe and may help with stress." },
    { type: "heading", text: "Caffeine: Tea and Coffee" },
    { type: "para", text: "Moderate intake of tea or coffee is generally considered acceptable. Very high caffeine intake may cause small, short-term rises in eye pressure in some people, especially those with a strong family history. Spreading drinks through the day rather than having several cups at once is a sensible approach." },
    { type: "heading", text: "Fluid Intake" },
    { type: "para", text: "Drinking large amounts of water in a short time may temporarily raise eye pressure. Drink steadily through the day rather than in large amounts at once." },
    { type: "heading", text: "Driving" },
    { type: "para", text: "Glaucoma can affect side vision, which is important for safe driving. Many people with early or moderate glaucoma drive safely. Your eye doctor can assess your visual field and advise you. Be cautious at night if glare or reduced contrast is a problem, and tell your doctor if you notice difficulty seeing cars or pedestrians to the side." },
    { type: "heading", text: "Sleep" },
    { type: "para", text: "Some evidence suggests sleeping position and night-time blood pressure dips may influence glaucoma, particularly normal-tension glaucoma. Avoid sleeping face-down with pressure on the eye. If you take blood pressure medicines at night, discuss timing with your doctors." },
    { type: "para", text: "Our article on [normal-tension glaucoma](link:17.1) explains why blood pressure and sleep matter." },
    { type: "heading", text: "Screen Use and Reading" },
    { type: "para", text: "Screens and reading do not worsen glaucoma. However, glaucoma drops can cause dry eye, which may make screen work uncomfortable. Regular breaks and lubricating drops help." },
    { type: "heading", text: "Diet" },
    { type: "para", text: "A balanced diet rich in leafy green vegetables, fruits and omega-3 fatty acids supports general eye health. No specific food cures glaucoma. Our article on [best foods for eye health](/blog/best-foods-for-eye-health/) has more ideas." },
    { type: "heading", text: "Smoking and Alcohol" },
    { type: "para", text: "Smoking harms blood vessels and overall eye health. Alcohol in moderation is generally not linked with glaucoma worsening, but excessive intake affects general health." },
    { type: "heading", text: "Medicines to Watch" },
    { type: "para", text: "Some medicines can affect eye pressure, particularly in angle-closure glaucoma, including certain cold remedies, antidepressants and steroids. Always tell your doctors and pharmacist that you have glaucoma." },
    { type: "para", text: "See [steroid-induced glaucoma](link:17.3) and [narrow angles and laser iridotomy](link:17.2) for the medicines that matter most." },
    { type: "heading", text: "Activities at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Activity", "Usually fine?", "Tip"],
      rows: [
        ["Brisk walking, cycling, swimming", "Yes", "Choose well-fitted goggles"],
        ["Heavy weightlifting", "With care", "Breathe steadily; avoid breath-holding"],
        ["Gentle yoga and meditation", "Yes", "Avoid long head-down poses"],
        ["Headstands and shoulder stands", "Best avoided", "Ask your doctor"],
        ["Tea and coffee", "In moderation", "Spread through the day"],
        ["Driving", "Often, with a field check", "Ask your doctor about night driving"],
      ],
    },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Regular aerobic exercise is generally good for glaucoma." },
    { type: "item", text: "Avoid prolonged head-down yoga poses." },
    { type: "item", text: "Moderate tea and coffee is usually fine." },
    { type: "item", text: "Get your vision checked for driving safety." },
    { type: "item", text: "Tell all your doctors you have glaucoma." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on managing treatment day to day, read our [Glaucoma Eye Drops guide](link:18.0). Our glaucoma team at [Mungale Eye Hospital](/contact-us/#book), led by [Dr. Sachin Mungale](/doctors/sachin-mungale/), is happy to answer lifestyle questions at your visit." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I do yoga if I have glaucoma?",
        a: [
          { type: "para", text: "Yes, most yoga is safe and beneficial for people with glaucoma. However, head-down or inverted poses such as headstands and shoulder stands can raise eye pressure and are usually best avoided. Gentle stretching, breathing exercises and meditation are good alternatives." },
        ],
      },
      {
        q: "Is it safe to drive with glaucoma?",
        a: [
          { type: "para", text: "Many people with early to moderate glaucoma drive safely. Advanced glaucoma can reduce side vision enough to affect driving. Your eye doctor can test your visual field and advise you. Tell your doctor if you notice difficulty seeing to the sides or at night." },
        ],
      },
      {
        q: "Does coffee raise eye pressure?",
        a: [
          { type: "para", text: "Caffeine may cause a small, temporary rise in eye pressure in some people. Moderate intake of one to two cups a day is generally considered acceptable for most people with glaucoma. Those with a strong family history or high caffeine intake may wish to discuss it with their doctor." },
        ],
      },
      {
        q: "Can exercise lower eye pressure?",
        a: [
          { type: "para", text: "Regular aerobic exercise such as brisk walking or cycling may modestly lower eye pressure and supports overall health. It does not replace glaucoma treatment but can be a helpful addition. Avoid breath-holding during heavy lifting and protect your eyes during contact sports." },
        ],
      },
      {
        q: "Can stress make glaucoma worse?",
        a: [
          { type: "para", text: "Stress may influence eye pressure and blood flow, though research is still developing. Managing stress through relaxation, adequate sleep, gentle exercise and meditation supports general wellbeing. Continuing your prescribed treatment remains the most important step." },
        ],
      },
      ],
    },
  ];
