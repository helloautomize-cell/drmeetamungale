import type { BlogBlock } from "@/content/blog-bodies";

// Article 12.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Expect some adjustment for up to two weeks, especially after a large prescription change, a first pair of glasses or a switch to progressive lenses. If discomfort continues beyond that, return to your eye care provider. Do not keep forcing glasses that clearly do not feel right." },
      ],
    },
    { type: "para", text: "A mild headache with new glasses is common and usually settles within a few days to two weeks as your brain adapts to the new correction. Headaches that last longer, feel severe or come with double vision or dizziness suggest the prescription, lens type or fit needs to be checked." },
    { type: "heading", text: "Why Do New Glasses Cause Headaches?" },
    { type: "h3", text: "Your Brain Is Adapting" },
    { type: "para", text: "Your eyes and brain had adjusted to seeing through your old glasses, or no glasses at all. A new prescription changes image size, sharpness and position slightly. The brain needs time to recalibrate." },
    { type: "h3", text: "Larger Prescription Changes" },
    { type: "para", text: "The bigger the change, the longer adaptation can take. This is common in children with increasing myopia and adults whose astigmatism correction changes." },
    { type: "h3", text: "New Lens Design" },
    { type: "para", text: "Moving from single vision to progressive lenses involves learning where to look for each distance. Our article on [progressive vs bifocal lenses](link:12.1) explains this adjustment in more detail. Looking through the wrong zone causes strain." },
    { type: "h3", text: "Frame Fit and Lens Centring" },
    { type: "para", text: "If the optical centre of each lens is not aligned with your pupils, your eyes work harder to fuse the images. Frames that sit crooked, too low or too close can have the same effect." },
    { type: "h3", text: "Astigmatism Correction" },
    { type: "para", text: "Changes in astigmatism power or axis can make floors look tilted or straight lines look curved at first." },
    { type: "heading", text: "How Long Is Too Long?" },
    { type: "para", text: "Most people feel comfortable within a few days. Up to two weeks is still within normal range, particularly for progressives." },
    { type: "para", text: "Get your glasses rechecked if:" },
    { type: "item", text: "Headaches persist beyond two weeks" },
    { type: "item", text: "You see double" },
    { type: "item", text: "One eye feels clearly blurrier than the other" },
    { type: "item", text: "You feel dizzy or nauseous" },
    { type: "item", text: "Vision is better with your old pair" },
    { type: "heading", text: "What Can You Do to Adjust Faster?" },
    { type: "item", text: "Wear the new glasses consistently instead of switching back to your old pair" },
    { type: "item", text: "Start with familiar tasks before long drives" },
    { type: "item", text: "With progressives, turn your head toward what you want to see" },
    { type: "item", text: "Take short breaks if your eyes feel tired" },
    { type: "item", text: "Ask your optician to adjust the frame if it slips or sits unevenly" },
    { type: "heading", text: "When a Headache Is Not About Glasses" },
    { type: "para", text: "Headaches are common and have many causes. Seek prompt medical care if a headache is sudden and severe, comes with eye pain, redness, halos around lights or nausea, or is linked with sudden vision loss. These symptoms can occur in [acute angle-closure glaucoma](/blog/acute-glaucoma-attack-symptoms-emergency-care/) and other conditions that need urgent assessment." },
    { type: "para", text: "Frequent headaches with fluctuating vision may also point to dry eye, uncontrolled blood sugar or other health issues worth discussing with a doctor." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Mild headaches in the first two weeks are common." },
    { type: "item", text: "Big prescription changes and progressives take longer to adapt to." },
    { type: "item", text: "Fit and lens centring matter as much as power." },
    { type: "item", text: "Persistent headaches, double vision or dizziness need a recheck." },
    { type: "item", text: "Severe headache with eye pain or vision loss needs urgent care." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on lens types and fittings, read our [Spectacle Lenses guide](link:12.0). If your new glasses still feel wrong, our team at [Mungale Eye Hospital](/contact-us/#book) can recheck them." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is it normal for new glasses to feel strange?",
        a: [
          { type: "para", text: "Yes. New glasses can make objects seem slightly larger, smaller, closer or tilted at first, especially with a significant prescription change or new lens design. This usually fades within a few days to two weeks as your brain adapts. If it does not, the prescription or fit should be checked." },
        ],
      },
      {
        q: "Should I switch back to my old glasses if the new ones give me a headache?",
        a: [
          { type: "para", text: "Switching back and forth can slow adaptation. Try to wear the new pair consistently for a few days unless symptoms are severe. If the headache is strong, or comes with double vision or dizziness, stop and return for a recheck rather than pushing through." },
        ],
      },
      {
        q: "Can wrong pupillary distance cause headaches?",
        a: [
          { type: "para", text: "Yes. If the optical centres of the lenses do not line up with your pupils, your eyes work harder to combine the two images, which can cause strain and headaches. This is particularly noticeable with stronger prescriptions. Your optician can measure and verify lens centring." },
        ],
      },
      {
        q: "Why do my new glasses make the floor look curved?",
        a: [
          { type: "para", text: "A change in astigmatism correction or a move to progressive lenses can make flat surfaces appear tilted or curved at first. This is usually temporary. If it continues beyond two weeks or makes you unsteady, ask for the axis and fit to be rechecked." },
        ],
      },
      {
        q: "When is a headache an eye emergency?",
        a: [
          { type: "para", text: "A sudden, severe headache with eye pain, redness, blurred vision, halos around lights, nausea or vomiting needs urgent medical attention, as it can signal acute angle-closure glaucoma. Sudden vision loss with headache also needs immediate care. These symptoms are not caused by an adjustment to new glasses." },
        ],
      },
      ],
    },
  ];
