import type { BlogBlock } from "@/content/blog-bodies";

// Article 20.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Fuchs' dystrophy typically causes morning blur, glare and halos that ease as the day goes on. Dry eye usually causes gritty, fluctuating vision that improves with blinking. An eye examination with a slit lamp, specular microscopy and corneal thickness measurement can tell these apart." },
      ],
    },
    { type: "para", text: "Blurry vision on waking that slowly improves over the morning can be a sign of Fuchs' dystrophy, a condition in which the cornea swells overnight because its inner pumping cells are not working well. Other common causes include dry eye, eyelid problems and sleeping in contact lenses. If morning blur lasts more than an hour or keeps getting longer, see an eye doctor." },
    { type: "heading", text: "Why Does the Cornea Swell Overnight?" },
    { type: "para", text: "The cornea stays clear because a layer of cells on its inner surface, the endothelium, pumps water out. While your eyes are closed during sleep, tears cannot evaporate from the surface, so the cornea naturally holds a little more water." },
    { type: "para", text: "In healthy eyes, the endothelium handles this easily. In Fuchs' dystrophy, the weakened endothelium cannot keep up, so the cornea swells overnight. As your eyes stay open, evaporation draws water out and vision clears gradually." },
    { type: "heading", text: "Signs That Point to Fuchs' Dystrophy" },
    { type: "item", text: "Blur on waking that improves over one to several hours" },
    { type: "item", text: "Glare and halos around lights, especially at night" },
    { type: "item", text: "Symptoms worse in humid weather" },
    { type: "item", text: "Gradual increase in how long morning blur lasts over months or years" },
    { type: "item", text: "Age over 40, with a family history in some cases" },
    { type: "para", text: "A [specular microscopy](link:20.2) test can show endothelial changes." },
    { type: "heading", text: "Other Causes of Morning Blur" },
    { type: "h3", text: "Dry Eye" },
    { type: "para", text: "Tear production drops overnight. Some people's eyelids do not close fully during sleep, called nocturnal lagophthalmos, which dries the cornea. Vision is blurry and gritty but often clears quickly with blinking or lubricating drops." },
    { type: "h3", text: "Blepharitis and Meibomian Gland Dysfunction" },
    { type: "para", text: "Oily debris from inflamed eyelid margins can smear across the eye in the morning." },
    { type: "h3", text: "Sleeping in Contact Lenses" },
    { type: "para", text: "Lenses worn overnight reduce oxygen to the cornea, causing swelling and blur. They also raise infection risk." },
    { type: "h3", text: "Corneal Swelling After Cataract Surgery" },
    { type: "para", text: "People with borderline endothelial cells may develop morning blur after cataract surgery." },
    { type: "h3", text: "Blood Sugar Changes" },
    { type: "para", text: "Fluctuating blood sugar in diabetes can affect lens focus and cause variable vision." },
    { type: "heading", text: "Morning Blur: Which Cause Fits?" },
    {
      type: "table",
      text: "",
      head: ["Clue", "Fuchs' dystrophy", "Dry eye", "Blepharitis", "Overnight contact lens wear"],
      rows: [
        ["Blur clears", "Slowly, over hours", "Quickly, with blinking", "After wiping lids", "After lens removal"],
        ["Feeling", "Hazy, with glare", "Gritty, burning", "Crusty, itchy lids", "Sore, hazy"],
        ["Trend over time", "Lasts longer over months", "Variable", "Recurring", "Linked to wear"],
        ["Usual first step", "Cornea examination", "Lubricants", "Lid hygiene", "Stop sleeping in lenses"],
      ],
    },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an appointment if:" },
    { type: "item", text: "Morning blur lasts more than an hour" },
    { type: "item", text: "It is getting longer over time" },
    { type: "item", text: "You notice glare and halos" },
    { type: "item", text: "You plan to have cataract surgery" },
    { type: "para", text: "Seek urgent care for eye pain, sudden vision loss or a red eye with light sensitivity." },
    { type: "heading", text: "How Is the Cause Found?" },
    { type: "item", text: "Slit lamp examination to look for guttae, the deposits typical of Fuchs'" },
    { type: "item", text: "Specular microscopy to count endothelial cells" },
    { type: "item", text: "Pachymetry to measure corneal thickness, ideally in the morning" },
    { type: "item", text: "Tear film assessment for dry eye" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Morning blur that clears through the day is a classic Fuchs' sign." },
    { type: "item", text: "Dry eye and eyelid problems are other common causes." },
    { type: "item", text: "Increasing duration of morning blur needs assessment." },
    { type: "item", text: "Specular microscopy and pachymetry help confirm the cause." },
    { type: "item", text: "Tell your surgeon about morning blur before cataract surgery." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on Fuchs' dystrophy, read our full [Fuchs' Dystrophy guide](link:20.0). [Dr. Meeta Mungale](/doctors/meeta-mungale/), cornea specialist at [Mungale Eye Hospital](/contact-us/#book), can evaluate the cause of your morning blur." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is it normal to have blurry vision when I wake up?",
        a: [
          { type: "para", text: "Brief blurriness for a few minutes after waking is common and often due to dryness or tear film changes. Blur that lasts an hour or more, or gets longer over time, is not typical and should be checked, as it may indicate corneal swelling from Fuchs' dystrophy." },
        ],
      },
      {
        q: "How can I tell if morning blur is dry eye or Fuchs'?",
        a: [
          { type: "para", text: "Dry eye blur often improves quickly with blinking or lubricating drops and comes with grittiness. Fuchs' blur improves more slowly over hours and may come with glare and halos. An eye examination with specular microscopy can confirm which is responsible." },
        ],
      },
      {
        q: "Can hypertonic saline drops help morning blur?",
        a: [
          { type: "para", text: "In Fuchs' dystrophy, hypertonic saline drops or ointment can draw water out of the swollen cornea and help vision clear faster in the morning. They are used under an eye doctor's guidance and are less helpful for blur caused by dry eye." },
        ],
      },
      {
        q: "Does humidity make Fuchs' dystrophy worse?",
        a: [
          { type: "para", text: "Humid conditions slow evaporation from the eye surface, so corneal swelling may take longer to clear. Some people with Fuchs' dystrophy notice worse symptoms during the monsoon. Dry, warm air tends to help vision clear faster." },
        ],
      },
      {
        q: "Should I worry about morning blur before cataract surgery?",
        a: [
          { type: "para", text: "Yes, mention it to your surgeon. Morning blur may indicate weak endothelial cells, which can be affected by cataract surgery. Your surgeon may check endothelial cell count and corneal thickness and plan protective techniques or combined procedures if needed." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: What is Fuchs' dystrophy?](https://www.aao.org/eye-health/diseases/what-is-fuchs-dystrophy)" },
    { type: "item", text: "[National Eye Institute: Corneal dystrophies](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/corneal-conditions/corneal-dystrophies)" },
  ];
