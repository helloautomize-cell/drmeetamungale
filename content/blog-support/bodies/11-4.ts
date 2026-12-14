import type { BlogBlock } from "@/content/blog-bodies";

// Article 11.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "The most frequent causes are dry eye, an old or poorly fitting lens, deposits on the lens, the wrong material, eyelid inflammation and allergies. Long screen hours and air conditioning make all of these worse. Changing material, switching to daily lenses, treating dry eye or adjusting the fit often restores comfortable wear." },
      ],
    },
    { type: "para", text: "Contact lens intolerance means your lenses start to feel dry, scratchy or tiring, often towards the end of the day, until you want to take them out early. It is one of the most common reasons people stop wearing lenses. The good news is that the cause can usually be found and fixed." },
    { type: "heading", text: "Why Do My Lenses Feel Fine in the Morning but Not by Evening?" },
    { type: "para", text: "A soft lens contains water. Through the day, some of it evaporates, and the lens draws moisture from your tears. If your tear film is thin or unstable, the lens surface dries out and starts to drag on the eyelid with each blink. This end-of-day dryness is a classic sign of lens-related dry eye." },
    { type: "para", text: "Screens reduce how often and how fully we blink. Air-conditioned offices and Vadodara's dry winter and hot summer air speed up evaporation further." },
    { type: "heading", text: "Common Causes of Lens Discomfort" },
    { type: "h3", text: "Dry Eye Disease" },
    { type: "para", text: "If your eyes feel gritty or burning even without lenses, underlying [dry eye disease](/blog/dry-eye-disease-causes-symptoms-treatment/) is likely. Meibomian gland dysfunction, where the oil glands in the eyelids do not work well, is a frequent culprit. Treating the eyelids and tear film often makes lens wear comfortable again." },
    { type: "h3", text: "Deposits and Old Lenses" },
    { type: "para", text: "Proteins and oils from tears build up on reusable lenses. Over time they roughen the surface and can trigger irritation or an allergic reaction under the upper lid called giant papillary conjunctivitis." },
    { type: "h3", text: "Poor Fit" },
    { type: "para", text: "A lens that is too tight can cause redness and a ring-like mark, while one that is too loose moves excessively and feels unstable. Eyes change over time, so a lens that once fit perfectly may no longer suit you." },
    { type: "h3", text: "Material and Solution Sensitivity" },
    { type: "para", text: "Some people react to preservatives in certain solutions. Others find one lens material holds moisture better than another." },
    { type: "h3", text: "Allergies" },
    { type: "para", text: "Seasonal or dust allergies cause itching and mucus that coats lenses. Daily disposables and anti-allergy treatment often help." },
    { type: "heading", text: "What Can Help Lenses Feel More Comfortable?" },
    { type: "item", text: "Switch to daily disposable or silicone hydrogel lenses" },
    { type: "item", text: "Use rewetting drops approved for contact lenses" },
    { type: "item", text: "Follow the 20-20-20 rule during screen work, as explained in our [screen time and dry eyes guide](/blog/screen-time-dry-eyes-20-20-20-rule/)" },
    { type: "item", text: "Reduce daily wearing time and give your eyes lens-free evenings" },
    { type: "item", text: "Treat eyelid inflammation with warm compresses and lid hygiene if advised" },
    { type: "item", text: "Replace lenses and cases on schedule" },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an assessment if discomfort persists for more than a few days despite these steps. A [dry eye evaluation](/answers/dry-eye-evaluation-idra-test/) can look at tear quality and gland function. Seek same-day care if discomfort turns into pain, redness, light sensitivity or blurred vision, as these may signal infection." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "End-of-day dryness is the most common lens complaint." },
    { type: "item", text: "Dry eye, deposits, poor fit and allergies are the usual causes." },
    { type: "item", text: "Material changes and daily lenses often fix the problem." },
    { type: "item", text: "Pain and redness are different from discomfort and need prompt care." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Lens comfort is a key part of safe wear. Our [Contact Lenses Guide](link:11.0) explains fitting and care in more depth, and our clinic can assess your tear film and lens fit." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can dry eyes stop me from wearing contact lenses?",
        a: [
          { type: "para", text: "Not necessarily. Many people with mild to moderate dry eye wear lenses comfortably after the tear film is treated and the lens type is changed. Daily silicone hydrogel lenses and scleral lenses are common options. Severe dry eye may limit wearing time, which your eye doctor can discuss after testing." },
        ],
      },
      {
        q: "Which eye drops can I use with contact lenses?",
        a: [
          { type: "para", text: "Use lubricating drops labelled as suitable for contact lens wear, ideally preservative-free. Avoid redness-relief drops and medicated drops unless your doctor prescribes them, since some can interact with lens materials or mask problems. Ask your eye doctor before using any new drop with lenses in." },
        ],
      },
      {
        q: "Why do my lenses feel worse after using a new solution?",
        a: [
          { type: "para", text: "Some people are sensitive to preservatives or ingredients in certain multipurpose solutions. Redness, stinging or discomfort after a switch suggests sensitivity. Go back to the previous solution and ask your eye doctor about a preservative-free or hydrogen peroxide system if the problem continues." },
        ],
      },
      {
        q: "Should I stop wearing lenses if they feel uncomfortable?",
        a: [
          { type: "para", text: "Taking a break is sensible. Switch to glasses for a day or two and see if symptoms settle. If discomfort returns as soon as you resume wearing, the lens or tear film needs assessment. If you feel pain or notice redness and blurred vision, stop wearing lenses and get checked promptly." },
        ],
      },
      {
        q: "Can contact lenses cause permanent eye damage?",
        a: [
          { type: "para", text: "Most discomfort issues are reversible. Serious damage is uncommon and usually linked to infection, prolonged oxygen deprivation or ignoring warning signs. Following hygiene rules, attending regular checks and acting quickly on pain or redness keep the risk low." },
        ],
      },
      ],
    },
  ];
