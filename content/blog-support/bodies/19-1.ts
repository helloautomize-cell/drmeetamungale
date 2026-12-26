import type { BlogBlock } from "@/content/blog-bodies";

// Article 19.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "PCO is common and not a sign that surgery failed. It can appear months or years after surgery. YAG laser makes a small opening in the cloudy capsule without cuts or stitches. The procedure takes a few minutes, and most people notice improvement quickly." },
      ],
    },
    { type: "para", text: "Posterior capsule opacification (PCO) is clouding of the thin membrane behind the artificial lens implanted during cataract surgery. It causes gradual blurring and glare, similar to the original cataract. YAG laser capsulotomy is a quick, usually painless outpatient procedure that clears this cloudiness, usually restoring clear vision within a day." },
    { type: "heading", text: "What Causes PCO?" },
    { type: "para", text: "During cataract surgery, the cloudy lens is removed, but its outer bag, the capsule, is kept to hold the new intraocular lens (IOL). Some lens cells remain and can grow across the back of the capsule over time, making it hazy." },
    { type: "para", text: "PCO may be more likely in younger patients, people with diabetes or uveitis and with certain lens designs, but it can happen to anyone." },
    { type: "heading", text: "Symptoms of PCO" },
    { type: "item", text: "Gradually blurred or cloudy vision" },
    { type: "item", text: "Glare or halos, especially from headlights" },
    { type: "item", text: "Reduced contrast" },
    { type: "item", text: "Feeling that the cataract has come back" },
    { type: "para", text: "These symptoms develop slowly, often over months." },
    { type: "heading", text: "How Is PCO Diagnosed?" },
    { type: "para", text: "An eye doctor examines the eye with a slit lamp after dilating the pupil. The cloudy capsule is usually easy to see behind the lens implant." },
    { type: "heading", text: "What Happens During YAG Laser Capsulotomy?" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Drops are used to dilate the pupil and sometimes to prevent a pressure rise."],
        ["You sit at a laser machine similar to a slit lamp."],
        ["A contact lens may be placed on the eye to focus the laser."],
        ["The laser makes a small opening in the cloudy capsule. You may see flashes and hear clicks."],
        ["The procedure usually takes a few minutes and is usually painless."],
      ],
    },
    { type: "heading", text: "What to Expect Afterwards" },
    { type: "item", text: "Vision may be blurry for a few hours due to dilating drops" },
    { type: "item", text: "Most people notice clearer vision within a day" },
    { type: "item", text: "Some see new floaters for a few days or weeks, which usually settle" },
    { type: "item", text: "Anti-inflammatory drops may be prescribed" },
    { type: "item", text: "Eye pressure is checked after the procedure" },
    { type: "para", text: "You can usually resume normal activities the same or next day." },
    { type: "heading", text: "YAG Laser at a Glance" },
    {
      type: "table",
      text: "",
      head: ["When", "What to expect"],
      rows: [
        ["Before", "Dilating drops; sometimes a drop to prevent a pressure rise"],
        ["During", "A few minutes at the laser; flashes and clicks; usually little or no pain"],
        ["First few hours", "Blur from dilating drops"],
        ["Next day", "Vision usually clearer"],
        ["Days to weeks", "Some floaters, which often settle"],
        ["Follow-up", "Eye pressure and retina check as advised"],
      ],
    },
    { type: "heading", text: "Are There Risks?" },
    { type: "para", text: "YAG laser is considered safe. Possible risks include:" },
    { type: "item", text: "Temporary rise in eye pressure" },
    { type: "item", text: "Floaters" },
    { type: "item", text: "Mild inflammation" },
    { type: "item", text: "Rarely, retinal detachment or swelling at the back of the eye" },
    { type: "para", text: "Seek urgent care if you notice sudden flashes, a shower of floaters or a curtain over vision after the procedure." },
    { type: "heading", text: "Can PCO Come Back After YAG Laser?" },
    { type: "para", text: "Once the capsule is opened, PCO generally does not return in that area. YAG laser is usually a one-time treatment." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "PCO is clouding of the capsule behind the lens implant." },
    { type: "item", text: "It causes gradual blurring and glare." },
    { type: "item", text: "YAG laser clears it in minutes without surgery." },
    { type: "item", text: "Vision usually improves within a day." },
    { type: "item", text: "PCO rarely returns after treatment." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on long-term care after cataract surgery, read our [After Cataract Surgery guide](link:19.0). YAG laser capsulotomy is available at [Mungale Eye Hospital](/contact-us/#book), Kothi, Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is YAG laser capsulotomy painful?",
        a: [
          { type: "para", text: "No. YAG laser is generally painless. Numbing drops may be used if a contact lens is placed on the eye. You may see flashes of light and hear clicking sounds during the procedure, which takes only a few minutes." },
        ],
      },
      {
        q: "How soon will my vision improve after YAG laser?",
        a: [
          { type: "para", text: "Most people notice clearer vision within a few hours to a day, once the dilating drops wear off. Some floaters may be visible for a short time. If vision does not improve or worsens, contact your eye doctor." },
        ],
      },
      {
        q: "Does PCO mean my cataract surgery failed?",
        a: [
          { type: "para", text: "No. PCO is a common and expected possibility after cataract surgery and does not mean the surgery was unsuccessful. It happens because remaining lens cells grow on the capsule. It is easily treated with YAG laser." },
        ],
      },
      {
        q: "Can I drive after YAG laser?",
        a: [
          { type: "para", text: "Your vision may be blurry for a few hours because of the dilating drops. It is best to arrange for someone else to drive you home. Many people can drive the next day once vision is clear." },
        ],
      },
      {
        q: "Will I need YAG laser more than once?",
        a: [
          { type: "para", text: "Usually not. Once the cloudy capsule is opened, the clouding generally does not return in that area. YAG laser is typically a one-time procedure for each eye." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: What is a posterior capsulotomy?](https://www.aao.org/eye-health/treatments/what-is-posterior-capsulotomy)" },
    { type: "item", text: "[AAO: Lens capsule](https://www.aao.org/eye-health/anatomy/lens-capsule-definition)" },
  ];
