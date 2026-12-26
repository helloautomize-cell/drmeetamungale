import type { BlogBlock } from "@/content/blog-bodies";

// Article 20.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "The test reports endothelial cell density (cells per square millimetre), along with cell size and shape. Higher cell density and regular, hexagonal cells generally indicate a healthier endothelium. Lower counts or irregular cells may mean the cornea is more vulnerable to swelling." },
      ],
    },
    { type: "para", text: "Specular microscopy is a quick, painless test that photographs the endothelium, the single layer of cells lining the inside of the cornea, and counts them. These cells pump water out of the cornea to keep it clear. The test helps diagnose conditions like Fuchs' dystrophy and assess whether the cornea can safely handle cataract or other eye surgery." },
    { type: "heading", text: "How Is the Test Done?" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["You sit at the machine and rest your chin on a support."],
        ["You look at a fixation light."],
        ["The camera takes images of the back of the cornea, usually without touching the eye."],
        ["The software analyses the images in seconds."],
      ],
    },
    { type: "para", text: "No drops are usually needed, and you can return to normal activities immediately." },
    { type: "heading", text: "What Does the Report Show?" },
    { type: "h3", text: "Endothelial Cell Density (ECD)" },
    { type: "para", text: "The number of cells per square millimetre. Cell density naturally decreases slowly with age. Young adults generally have higher counts than older adults. Your eye doctor interprets your result in the context of your age and eye condition." },
    { type: "h3", text: "Coefficient of Variation (CV)" },
    { type: "para", text: "Measures how much cell sizes vary. Healthy endothelium has fairly uniform cells. Higher variation, called polymegathism, suggests stress on the endothelium." },
    { type: "h3", text: "Hexagonality" },
    { type: "para", text: "The percentage of cells with a regular six-sided shape. A lower percentage, called pleomorphism, also suggests stress or disease." },
    { type: "h3", text: "Central Corneal Thickness" },
    { type: "para", text: "Some machines also measure corneal thickness, which helps detect swelling." },
    { type: "heading", text: "What Each Measurement Tells You" },
    {
      type: "table",
      text: "",
      head: ["Measurement", "What it shows", "A concern when"],
      rows: [
        ["Cell density", "How many cells remain", "Low for your age"],
        ["Coefficient of variation", "How uneven the cell sizes are", "High, suggesting stress"],
        ["Hexagonality", "How regular the cell shapes are", "Low, suggesting stress or disease"],
        ["Corneal thickness", "Whether the cornea is swollen", "Increased"],
      ],
    },
    { type: "para", text: "Your eye doctor reads all four together, with your age and symptoms." },
    { type: "heading", text: "Why Does Endothelial Cell Count Matter?" },
    { type: "para", text: "Endothelial cells do not regenerate in adults. When cells are lost, neighbouring cells spread out to cover the gap. If the count falls too low, the pump fails and the cornea swells, causing blurred vision." },
    { type: "para", text: "Cell loss in [Fuchs' dystrophy](link:20.0) is described in our main guide, and swelling after surgery in [corneal edema after cataract surgery](link:20.3)." },
    { type: "heading", text: "Who Needs Specular Microscopy?" },
    { type: "item", text: "People with suspected or known Fuchs' dystrophy" },
    { type: "item", text: "People with morning blur or corneal swelling" },
    { type: "item", text: "Before cataract surgery in eyes with corneal disease or previous surgery" },
    { type: "item", text: "Before or after corneal transplant" },
    { type: "item", text: "Long-term contact lens wearers with corneal changes" },
    { type: "item", text: "After eye trauma or inflammation affecting the cornea" },
    { type: "item", text: "Before some refractive or intraocular lens procedures" },
    { type: "heading", text: "What If My Cell Count Is Low?" },
    { type: "para", text: "A low count does not automatically mean you will have problems. Your eye doctor will consider:" },
    { type: "item", text: "Your age" },
    { type: "item", text: "Corneal thickness" },
    { type: "item", text: "Symptoms" },
    { type: "item", text: "Planned surgery" },
    { type: "para", text: "If you need cataract surgery, your surgeon may use protective techniques and special viscoelastic substances to reduce cell loss. In some cases, combined cataract surgery and endothelial keratoplasty may be advised." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Specular microscopy photographs and counts corneal endothelial cells." },
    { type: "item", text: "It is quick, painless and usually contact-free." },
    { type: "item", text: "Cell density, size variation and shape all matter." },
    { type: "item", text: "Low counts raise the risk of corneal swelling." },
    { type: "item", text: "It is important before cataract surgery in at-risk eyes." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on corneal endothelial disease, read our [Fuchs' Dystrophy guide](link:20.0). Specular microscopy is part of [cornea evaluation](/answers/cornea-evaluation-tests-explained/) at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is specular microscopy painful?",
        a: [
          { type: "para", text: "No. Specular microscopy is painless and usually does not touch the eye. You simply look at a light while the camera takes pictures of the back of your cornea. The test takes only a few minutes and does not affect your vision afterwards." },
        ],
      },
      {
        q: "What is a normal endothelial cell count?",
        a: [
          { type: "para", text: "Endothelial cell density varies with age, decreasing slowly over a lifetime. Younger people generally have higher counts. Your eye doctor will interpret your result based on your age, corneal thickness and any planned surgery rather than a single fixed number." },
        ],
      },
      {
        q: "Can endothelial cells grow back?",
        a: [
          { type: "para", text: "In adults, corneal endothelial cells do not regenerate in a meaningful way. When cells are lost, remaining cells enlarge and spread to cover the space. This is why protecting endothelial cells during eye surgery and monitoring them in conditions like Fuchs' dystrophy is important." },
        ],
      },
      {
        q: "Why do I need this test before cataract surgery?",
        a: [
          { type: "para", text: "Cataract surgery causes some loss of endothelial cells. If your count is already low, the cornea may swell after surgery. Specular microscopy helps your surgeon assess risk, plan protective techniques and discuss whether additional procedures might be needed." },
        ],
      },
      {
        q: "Do contact lenses affect endothelial cells?",
        a: [
          { type: "para", text: "Long-term contact lens wear, especially with low-oxygen lenses, can stress the endothelium and change cell shape and size. Modern high-oxygen lenses reduce this risk. Long-term lens wearers with corneal changes may benefit from a specular microscopy check." },
        ],
      },
      ],
    },
  ];
