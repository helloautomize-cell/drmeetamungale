import type { BlogBlock } from "@/content/blog-bodies";

// Article 19.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Expect to need glasses for at least some tasks with monofocal lenses. Multifocal and EDOF lenses offer more freedom from glasses but may cause halos at night. Your final glasses prescription is usually given four to six weeks after surgery." },
      ],
    },
    { type: "para", text: "Whether you need glasses after cataract surgery depends mainly on the type of lens implant you choose and how your eyes heal. With standard monofocal lenses set for distance, most people see well far away but need reading glasses for close work. Toric lenses reduce the need for distance glasses in people with astigmatism. Multifocal and extended depth of focus (EDOF) lenses can reduce dependence on glasses for many tasks." },
    { type: "heading", text: "How Lens Choice Affects Glasses" },
    { type: "h3", text: "Monofocal Lenses" },
    { type: "para", text: "These provide clear vision at one distance, usually far. Most people need:" },
    { type: "item", text: "Reading glasses for phones, books and labels" },
    { type: "item", text: "Sometimes intermediate glasses for computers" },
    { type: "para", text: "Some people choose \"monovision,\" where one eye is set for distance and the other for near. This can reduce dependence on glasses but does not suit everyone." },
    { type: "h3", text: "Toric Lenses" },
    { type: "para", text: "Designed to correct astigmatism. People with significant astigmatism who choose toric lenses often see well at distance without glasses but still need reading glasses unless the lens is also multifocal." },
    { type: "h3", text: "Multifocal Lenses" },
    { type: "para", text: "These have zones for distance, intermediate and near vision. Many people can manage most daily tasks without glasses. Trade-offs may include halos or glare around lights at night and slightly reduced contrast." },
    { type: "h3", text: "Extended Depth of Focus (EDOF) Lenses" },
    { type: "para", text: "EDOF lenses provide a continuous range from distance to intermediate, with functional near vision for many tasks. They tend to cause fewer halos than some multifocal lenses, but very fine print may still need reading glasses." },
    { type: "para", text: "Our article on [cataract lens types](/blog/cataract-lens-types-monofocal-toric-multifocal-edof/) compares these in more detail." },
    { type: "heading", text: "Lens Types and Glasses at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Lens", "Distance", "Intermediate", "Near", "Night halos"],
      rows: [
        ["Monofocal", "Clear if set for distance", "Often needs help", "Reading glasses", "Fewer"],
        ["Toric", "Clear, corrects astigmatism", "Often needs help", "Reading glasses", "Fewer"],
        ["Multifocal", "Clear", "Good", "Good", "More common"],
        ["EDOF", "Clear", "Good", "Functional for many", "Fewer than multifocal"],
      ],
    },
    { type: "para", text: "Results vary from person to person, so ask your surgeon what to expect for your eyes." },
    { type: "heading", text: "Why Might You Still Need Glasses?" },
    { type: "item", text: "Small residual refractive error or astigmatism" },
    { type: "item", text: "Very fine near work, such as threading a needle" },
    { type: "item", text: "Night driving comfort" },
    { type: "item", text: "Eye conditions affecting the retina or cornea" },
    { type: "heading", text: "When Should You Get New Glasses?" },
    { type: "para", text: "The eye needs time to settle after surgery. Most surgeons recommend waiting about four to six weeks before getting a final glasses prescription. Until then, temporary reading glasses may help." },
    { type: "para", text: "If you are having both eyes operated, your surgeon may advise waiting until both have healed." },
    { type: "heading", text: "Choosing the Right Lens for You" },
    { type: "para", text: "Think about:" },
    { type: "item", text: "How much you read, use computers or drive at night" },
    { type: "item", text: "Whether you mind wearing glasses" },
    { type: "item", text: "Your tolerance for halos at night" },
    { type: "item", text: "Your budget" },
    { type: "item", text: "Other eye conditions such as glaucoma, macular disease or corneal problems, which may make some lenses unsuitable" },
    { type: "para", text: "Discuss these openly with your surgeon before surgery." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Monofocal lenses usually require reading glasses." },
    { type: "item", text: "Toric lenses correct astigmatism." },
    { type: "item", text: "Multifocal and EDOF lenses reduce dependence on glasses." },
    { type: "item", text: "Final glasses are usually prescribed four to six weeks after surgery." },
    { type: "item", text: "Lens choice should match your lifestyle and eye health." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on life after surgery, read our [After Cataract Surgery guide](link:19.0). Our cataract team at [Mungale Eye Hospital](/contact-us/#book) can help you choose a lens that fits your daily needs." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I get rid of glasses completely after cataract surgery?",
        a: [
          { type: "para", text: "Some people achieve near-complete freedom from glasses with multifocal or EDOF lenses, especially if astigmatism is also corrected. However, results vary, and some people still use glasses for certain tasks. Your surgeon can explain realistic expectations for your eyes." },
        ],
      },
      {
        q: "When can I get new glasses after cataract surgery?",
        a: [
          { type: "para", text: "Most surgeons recommend waiting about four to six weeks after surgery, when the eye has healed and vision has stabilised. If both eyes need surgery, you may be advised to wait until both have recovered before getting a final prescription." },
        ],
      },
      {
        q: "Can I use my old glasses after cataract surgery?",
        a: [
          { type: "para", text: "Your old glasses are usually not suitable after surgery because your prescription usually changes. Some people remove the lens from the operated side temporarily. Inexpensive reading glasses can help with close work until your final prescription is ready." },
        ],
      },
      {
        q: "Why do I need reading glasses with a monofocal lens?",
        a: [
          { type: "para", text: "A monofocal lens focuses at one distance, usually far. The natural ability to change focus for near work is lost after cataract removal, so reading glasses provide the extra power needed for close tasks like reading and using a phone." },
        ],
      },
      {
        q: "Do multifocal lenses cause night vision problems?",
        a: [
          { type: "para", text: "Some people with multifocal lenses notice halos or glare around lights at night, especially early after surgery. Many adapt over several months. EDOF lenses may cause fewer halos. Discuss your night driving needs with your surgeon before choosing a lens." },
        ],
      },
      ],
    },
  ];
