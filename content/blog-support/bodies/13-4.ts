import type { BlogBlock } from "@/content/blog-bodies";

// Article 13.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Aim for one to two hours outdoors daily where possible, take regular breaks from close work, keep devices at a comfortable distance and avoid screens in the hour before bed. These habits support healthy eye development and may reduce the risk or speed of myopia." },
      ],
    },
    { type: "para", text: "Spending more time outdoors is one of the most consistently supported ways to lower a child's chance of developing myopia. Extended near work, including long sessions on handheld screens, is linked with myopia. Screens themselves are not the only cause, but balancing near work with daylight and distance viewing is good for developing eyes." },
    { type: "heading", text: "Why Does Outdoor Time Help?" },
    { type: "para", text: "Research across several countries has found that children who spend more time outdoors are less likely to become short-sighted. Two factors are thought to be involved." },
    { type: "item", text: "Bright light: daylight is many times brighter than indoor lighting. It is believed to stimulate the release of dopamine in the retina, which may help regulate eye growth." },
    { type: "item", text: "Distance viewing: outdoors, children naturally look at faraway objects, relaxing their focusing system." },
    { type: "para", text: "Outdoor time seems most helpful in preventing myopia from starting. Its effect on slowing existing myopia is less clear, but it remains a healthy habit." },
    { type: "heading", text: "How Does Screen Time Affect Children's Eyes?" },
    { type: "para", text: "Phones and tablets are usually held close to the face and used for long, uninterrupted periods. This sustained near focus adds to total near work." },
    { type: "para", text: "Other screen effects include:" },
    { type: "item", text: "Reduced blinking, causing dry and tired eyes" },
    { type: "item", text: "Eye strain and headaches" },
    { type: "item", text: "Delayed sleep if used late in the evening" },
    { type: "item", text: "Less time for outdoor play" },
    { type: "para", text: "Our article on [screen time and dry eyes](/blog/screen-time-dry-eyes-20-20-20-rule/) explains the comfort side of screen use." },
    { type: "heading", text: "Practical Habits for Families" },
    { type: "h3", text: "Daily Outdoor Time" },
    { type: "item", text: "Encourage outdoor play after school, even in short bursts" },
    { type: "item", text: "Walk or cycle to nearby places" },
    { type: "item", text: "Plan weekend park visits or outdoor sports" },
    { type: "item", text: "Protect children from midday heat with hats, shade and water during Vadodara summers" },
    { type: "h3", text: "Smarter Screen Use" },
    { type: "item", text: "Follow a simple break rule: every 20 to 30 minutes, look at something at least 20 feet (about 6 metres) away for 20 seconds" },
    { type: "item", text: "Hold devices at least an arm's length away when possible" },
    { type: "item", text: "Prefer larger screens, such as a TV or laptop, over phones for long viewing" },
    { type: "item", text: "Keep screens out of bedrooms in the hour before sleep" },
    { type: "h3", text: "Study Habits" },
    { type: "item", text: "Read in good lighting" },
    { type: "item", text: "Sit upright at a desk rather than lying down" },
    { type: "item", text: "Take short breaks during long homework sessions" },
    { type: "heading", text: "Does My Child Need to Stop Using Screens?" },
    { type: "para", text: "Screens are part of school and social life. Complete avoidance is neither practical nor necessary. Balance matters most: limit continuous near work, build in breaks and ensure outdoor time." },
    { type: "heading", text: "When to Book an Eye Check" },
    { type: "para", text: "Book an eye examination if your child squints, sits too close to the TV, complains of headaches or blurry vision, or has a parent with myopia. If your child already wears glasses and the number keeps increasing, ask about myopia control. Our article on [why the spectacle number keeps increasing](link:13.1) explains what to expect. See also [signs your child needs an eye test](link:13.5)." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Outdoor time is linked with a lower risk of developing myopia." },
    { type: "item", text: "Long near work, including handheld screens, is associated with myopia." },
    { type: "item", text: "Regular breaks and distance viewing help." },
    { type: "item", text: "Balance is more practical than avoiding screens altogether." },
    { type: "item", text: "Regular eye checks catch myopia early." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full explanation of causes and treatments, read our [Myopia in Children guide](link:13.0), or book a check at [Mungale Eye Hospital](/contact-us/#book)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How much outdoor time does my child need?",
        a: [
          { type: "para", text: "Many eye health experts suggest around one to two hours of outdoor time daily for children, where practical. The time can be split into shorter periods, such as walking to school and outdoor play after class. Even shaded outdoor areas are much brighter than indoor rooms." },
        ],
      },
      {
        q: "Is watching TV better than using a phone?",
        a: [
          { type: "para", text: "A TV is viewed from a greater distance, so it involves less near focusing than a handheld phone. This makes it slightly easier on the focusing system. However, any long screen session reduces outdoor time and blinking, so breaks and overall limits still matter." },
        ],
      },
      {
        q: "Can outdoor time reverse my child's myopia?",
        a: [
          { type: "para", text: "Outdoor time cannot reverse existing myopia because the eyeball does not shorten. Research suggests it mainly helps reduce the chance of myopia developing in the first place. It may have a small effect on progression, and it supports general health, so it remains worthwhile." },
        ],
      },
      {
        q: "Does reading books cause myopia like screens do?",
        a: [
          { type: "para", text: "Any prolonged close work, including reading books, contributes to near work. Reading is valuable and should not be discouraged. The key is to take regular breaks, keep a comfortable reading distance, use good lighting and balance reading with outdoor time." },
        ],
      },
      {
        q: "Should children with myopia avoid sports?",
        a: [
          { type: "para", text: "No. Sports and outdoor activities are encouraged. Children with glasses can use sports goggles or polycarbonate lenses for safety, and older children may use contact lenses. Being active outdoors benefits eye health and overall wellbeing." },
        ],
      },
      ],
    },
  ];
