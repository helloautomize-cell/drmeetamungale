import type { BlogBlock } from "@/content/blog-bodies";

// Article 18.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "SLT and drops both lower eye pressure. SLT may be used as a first treatment or added when drops are not enough or cause side effects. It takes a few minutes, is done with numbing drops and allows you to return to normal activities quickly. Many people still need some drops afterwards, and regular follow-up continues." },
      ],
    },
    { type: "para", text: "Selective laser trabeculoplasty (SLT) is a quick outpatient laser treatment that improves fluid drainage from the eye and lowers eye pressure in open-angle glaucoma. For many people, it can reduce the number of glaucoma drops needed, and some can stop drops altogether for a time. It does not suit every type of glaucoma, and its effect may wear off over years, but it can often be repeated." },
    { type: "heading", text: "How Does SLT Work?" },
    { type: "para", text: "Fluid inside the eye drains through the trabecular meshwork. In open-angle glaucoma, this drainage becomes less efficient. SLT uses short pulses of low-energy laser light aimed at pigmented cells in the meshwork. This triggers a healing response that improves drainage, lowering eye pressure." },
    { type: "para", text: "It is called \"selective\" because it targets specific cells without damaging surrounding tissue, which is why it can often be repeated." },
    { type: "heading", text: "Who Might Benefit From SLT?" },
    { type: "item", text: "People with primary open-angle glaucoma or ocular hypertension" },
    { type: "item", text: "People with pseudoexfoliation or pigmentary glaucoma" },
    { type: "item", text: "Those who find drops difficult to use regularly" },
    { type: "item", text: "People with side effects or allergies to drops" },
    { type: "item", text: "Those who prefer fewer daily medicines" },
    { type: "para", text: "SLT is generally not effective for angle-closure glaucoma, where the drainage angle is blocked, or for some secondary glaucomas." },
    { type: "para", text: "Two common reasons people look for alternatives are [missed glaucoma eye drop doses](link:18.3) and [side effects of glaucoma eye drops](link:18.2). The different forms of the disease are explained in our guide to the [types of glaucoma](link:17.0)." },
    { type: "heading", text: "SLT vs Eye Drops: How Do They Compare?" },
    { type: "h3", text: "Eye Drops" },
    { type: "item", text: "Effective and widely used" },
    { type: "item", text: "Need daily use, often lifelong" },
    { type: "item", text: "Can cause side effects such as redness, dryness and preservative irritation" },
    { type: "item", text: "Missed doses reduce effectiveness" },
    { type: "h3", text: "SLT" },
    { type: "item", text: "Single quick procedure, can be repeated" },
    { type: "item", text: "Removes the need to remember daily drops in some people" },
    { type: "item", text: "Few side effects" },
    { type: "item", text: "Effect may gradually reduce over years" },
    { type: "item", text: "Not everyone responds well" },
    { type: "para", text: "Many people end up using both, with SLT reducing how many drops they need." },
    { type: "heading", text: "SLT and Drops at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Factor", "Eye drops", "SLT"],
      rows: [
        ["Effort", "Daily, usually for life", "One short procedure"],
        ["Common side effects", "Redness, dryness, stinging", "Mild ache or redness for a short time"],
        ["How long it lasts", "Only while used", "Often years, then may need repeating"],
        ["Can it be repeated?", "Not applicable", "Often yes"],
        ["Suits angle-closure?", "Yes", "Generally not"],
        ["Still need follow-up?", "Yes", "Yes"],
      ],
    },
    { type: "heading", text: "What Happens During SLT?" },
    {
      type: "numlist",
      text: "",
      rows: [
        ["Numbing drops and a drop to prevent pressure spikes are applied."],
        ["A special contact lens is placed on the eye."],
        ["The laser is applied through a microscope. You may see flashes of light."],
        ["The procedure usually takes about five to ten minutes."],
        ["Eye pressure is checked afterwards."],
      ],
    },
    { type: "heading", text: "What to Expect After SLT" },
    { type: "item", text: "Mild ache, redness or blurry vision for a short time" },
    { type: "item", text: "Return to most activities the same or next day" },
    { type: "item", text: "Continue glaucoma drops until your doctor advises otherwise" },
    { type: "item", text: "Follow-up to check pressure, usually within weeks" },
    { type: "para", text: "Full effect may take several weeks to develop." },
    { type: "heading", text: "How Long Does SLT Last?" },
    { type: "para", text: "The pressure-lowering effect varies between people. For many, it lasts several years. If the effect wears off, SLT can often be repeated." },
    { type: "heading", text: "Are There Risks?" },
    { type: "para", text: "SLT is considered a low-risk procedure. Possible issues include a temporary rise in eye pressure, mild inflammation and, rarely, other complications. Your doctor will monitor you after treatment." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "SLT improves drainage in open-angle glaucoma." },
    { type: "item", text: "It may reduce or replace eye drops for some people." },
    { type: "item", text: "It is quick, low-risk and repeatable." },
    { type: "item", text: "It does not work for angle-closure glaucoma." },
    { type: "item", text: "Regular monitoring continues after SLT." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on daily glaucoma management, read our [Glaucoma Eye Drops guide](link:18.0). [Dr. Sachin Mungale](/doctors/sachin-mungale/), glaucoma specialist at [Mungale Eye Hospital](/contact-us/#book), can advise whether SLT suits you." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is SLT painful?",
        a: [
          { type: "para", text: "SLT is usually not painful. Numbing drops are used, and most people feel little more than mild pressure or see bright flashes. Some experience a mild ache or headache afterwards, which usually settles within a day with simple pain relief." },
        ],
      },
      {
        q: "Will I be able to stop my glaucoma drops after SLT?",
        a: [
          { type: "para", text: "Some people can reduce or stop drops after SLT, while others still need them to reach their target pressure. Never stop drops without your eye doctor's advice. Your pressure will be checked after the procedure to decide on the next steps." },
        ],
      },
      {
        q: "Can SLT be repeated?",
        a: [
          { type: "para", text: "Yes. Because SLT selectively targets pigmented cells without damaging surrounding tissue, it can often be repeated if its effect wears off. Your doctor will consider how well you responded the first time before recommending a repeat treatment." },
        ],
      },
      {
        q: "Is SLT suitable for angle-closure glaucoma?",
        a: [
          { type: "para", text: "SLT is mainly used for open-angle glaucoma. In angle-closure glaucoma, the drainage angle is narrowed or blocked, so laser peripheral iridotomy or other treatments are more appropriate. Gonioscopy helps your doctor decide which treatment suits your eyes." },
        ],
      },
      {
        q: "How soon does SLT start working?",
        a: [
          { type: "para", text: "Some pressure reduction may be seen within days, but full effect usually develops over several weeks. Your eye doctor will check your pressure at follow-up visits and may adjust your drops based on the results." },
        ],
      },
      ],
    },
  ];
