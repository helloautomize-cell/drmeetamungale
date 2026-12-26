import type { BlogBlock } from "@/content/blog-bodies";

// Article 19.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Cataract surgery can improve vision and may reduce eye pressure, but pressure can spike after surgery and steroid drops can raise it further. Your surgeon will plan around your glaucoma type, pressure control and optic nerve health. Combined procedures can address both conditions at once when needed." },
      ],
    },
    { type: "para", text: "People with glaucoma can usually have safe and successful cataract surgery. In some cases, especially angle-closure glaucoma, cataract surgery can also lower eye pressure. However, glaucoma eyes need extra planning before, during and after surgery to protect the optic nerve. Some patients benefit from combined cataract and glaucoma surgery." },
    { type: "heading", text: "Why Cataract and Glaucoma Often Occur Together" },
    { type: "para", text: "Both conditions become more common with age. Some glaucoma treatments, including certain surgeries and long-term drops, may also speed up cataract development. Conditions such as pseudoexfoliation can cause both." },
    { type: "heading", text: "Benefits of Cataract Surgery for Glaucoma Patients" },
    { type: "h3", text: "Clearer Vision" },
    { type: "para", text: "Removing the cloudy lens can improve vision and make glaucoma tests, such as visual fields and OCT scans, more reliable." },
    { type: "h3", text: "Lower Eye Pressure in Some Cases" },
    { type: "item", text: "Angle-closure glaucoma: the natural lens thickens with age and pushes the iris forward. Replacing it with a thin artificial lens widens the drainage angle and can significantly lower pressure." },
    { type: "item", text: "Open-angle glaucoma: a modest pressure reduction may occur in some patients." },
    { type: "para", text: "Some people can reduce the number of glaucoma drops after surgery." },
    { type: "heading", text: "Risks and Special Considerations" },
    { type: "h3", text: "Pressure Spikes" },
    { type: "para", text: "Eye pressure can rise in the first hours or days after surgery. In eyes with significant optic nerve damage, even short spikes can be harmful. Surgeons often check pressure soon after surgery and may use extra medication." },
    { type: "h3", text: "Steroid Response" },
    { type: "para", text: "Steroid drops used after surgery can raise pressure in some people. Your doctor may choose a milder steroid or monitor more closely." },
    { type: "h3", text: "Small Pupils and Weak Lens Support" },
    { type: "para", text: "Long-term glaucoma drops and conditions like pseudoexfoliation can cause small pupils and weak zonules, the fibres that hold the lens. This makes surgery more complex and may need special techniques." },
    { type: "h3", text: "Previous Glaucoma Surgery" },
    { type: "para", text: "If you have had trabeculectomy or a drainage device, cataract surgery can sometimes affect how well it works. Careful planning protects the existing drainage." },
    { type: "h3", text: "Lens Choice" },
    { type: "para", text: "Multifocal lenses may not suit people with significant glaucoma because they can reduce contrast sensitivity. Monofocal or EDOF lenses are often preferred." },
    { type: "heading", text: "Cataract Surgery by Glaucoma Type" },
    {
      type: "table",
      text: "",
      head: ["Situation", "What cataract surgery may do", "What your surgeon plans for"],
      rows: [
        ["Angle-closure glaucoma", "Can widen the angle and lower pressure", "Pressure control after surgery"],
        ["Open-angle glaucoma", "May lower pressure modestly", "Pressure spikes, steroid response"],
        ["After trabeculectomy or a drainage device", "Can affect the existing drainage", "Protecting the drainage"],
        ["Pseudoexfoliation", "Cataract surgery is more complex", "Weak lens support, small pupil"],
      ],
    },
    { type: "para", text: "If you are not sure which type you have, our guide to [the types of glaucoma](link:17.0) explains how they differ." },
    { type: "heading", text: "What Is Combined Cataract and Glaucoma Surgery?" },
    { type: "para", text: "Some patients need both conditions treated. Options include:" },
    { type: "item", text: "Phacoemulsification with trabeculectomy: cataract removal combined with creating a new drainage channel" },
    { type: "item", text: "Phacoemulsification with a glaucoma drainage device" },
    { type: "item", text: "Phacoemulsification with minimally invasive glaucoma surgery (MIGS) in suitable cases" },
    { type: "para", text: "Combined surgery means one operation and one recovery period, but it may be more complex. Your surgeon will discuss whether combined or staged surgery is better for you." },
    { type: "heading", text: "What Happens After Surgery?" },
    { type: "item", text: "More frequent pressure checks in the early weeks" },
    { type: "item", text: "Adjustment of glaucoma drops depending on pressure" },
    { type: "item", text: "Monitoring of the optic nerve and visual fields" },
    { type: "item", text: "Ongoing glaucoma care lifelong" },
    { type: "para", text: "Do not stop your glaucoma drops before or after surgery unless your doctor advises it." },
    { type: "para", text: "Our guide to [glaucoma eye drops](link:18.0) covers how to use them every day." },
    { type: "heading", text: "When to Seek Urgent Care" },
    { type: "para", text: "Seek immediate help for severe eye pain, headache, nausea, sudden blurred vision or halos after surgery, as these may indicate a pressure spike." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Glaucoma patients can usually have safe cataract surgery." },
    { type: "item", text: "Surgery may lower pressure, especially in angle-closure glaucoma." },
    { type: "item", text: "Pressure spikes and steroid response need close monitoring." },
    { type: "item", text: "Lens choice should consider glaucoma severity." },
    { type: "item", text: "Combined surgery treats both conditions in one operation." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on recovery and follow-up, read our [After Cataract Surgery guide](link:19.0). At [Mungale Eye Hospital](/contact-us/#book), [Dr. Sachin Mungale](/doctors/sachin-mungale/), glaucoma specialist, plans cataract surgery for glaucoma patients." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is cataract surgery safe if I have glaucoma?",
        a: [
          { type: "para", text: "Yes, cataract surgery is generally safe for people with glaucoma, but it needs careful planning. Your surgeon will consider your glaucoma type, eye pressure, optic nerve health and previous treatments. Closer monitoring after surgery helps protect the optic nerve from pressure spikes." },
        ],
      },
      {
        q: "Will cataract surgery cure my glaucoma?",
        a: [
          { type: "para", text: "Cataract surgery does not cure glaucoma. In angle-closure glaucoma, it can lower pressure, sometimes substantially, and may reduce the need for drops. In open-angle glaucoma, the effect is usually smaller. Most people still need ongoing glaucoma monitoring and treatment." },
        ],
      },
      {
        q: "Should I stop glaucoma drops before cataract surgery?",
        a: [
          { type: "para", text: "Do not stop your glaucoma drops unless your surgeon specifically tells you to. Stopping them may cause eye pressure to rise. Your surgeon will give clear instructions on which drops to continue before and after surgery." },
        ],
      },
      {
        q: "Can I have a multifocal lens if I have glaucoma?",
        a: [
          { type: "para", text: "Multifocal lenses may reduce contrast sensitivity, which can be a concern for people with glaucoma-related vision loss. Many surgeons prefer monofocal or EDOF lenses in glaucoma patients. Your surgeon will advise based on the severity of your glaucoma." },
        ],
      },
      {
        q: "What is combined cataract and glaucoma surgery?",
        a: [
          { type: "para", text: "Combined surgery removes the cataract and performs a glaucoma procedure, such as trabeculectomy or a drainage device, in the same operation. It is considered when both conditions need treatment. Your surgeon will discuss whether combined or staged surgery suits you." },
        ],
      },
      ],
    },
  ];
