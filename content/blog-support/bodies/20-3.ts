import type { BlogBlock } from "@/content/blog-bodies";

// Article 20.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Most early post-operative corneal swelling resolves with anti-inflammatory and sometimes hypertonic drops. If swelling lasts beyond a few months, the endothelium may not recover, and endothelial keratoplasty such as DMEK or DSEK may be considered to restore clarity." },
      ],
    },
    { type: "para", text: "Corneal edema after cataract surgery is swelling of the cornea that makes vision hazy or cloudy. Mild swelling in the first days is common and usually clears within a few days to weeks. Swelling that persists is more likely in people with weak corneal endothelial cells, such as those with Fuchs' dystrophy, and may need further treatment, including a partial corneal transplant." },
    { type: "heading", text: "Why Does the Cornea Swell After Cataract Surgery?" },
    { type: "para", text: "The endothelium, the inner layer of the cornea, pumps fluid out to keep it clear. During cataract surgery, some endothelial cells are lost due to surgical manipulation, fluid flow and ultrasound energy. In healthy eyes, the remaining cells compensate quickly." },
    { type: "para", text: "Swelling is more likely or longer-lasting if:" },
    { type: "item", text: "The endothelial cell count was already low, as in Fuchs' dystrophy" },
    { type: "item", text: "The cataract was very dense, requiring more energy" },
    { type: "item", text: "There were surgical complications" },
    { type: "item", text: "Eye pressure was high after surgery" },
    { type: "item", text: "There was significant inflammation" },
    { type: "item", text: "There was previous eye surgery or trauma" },
    { type: "para", text: "People with [Fuchs' dystrophy](link:20.0) can be at higher risk, and an endothelial cell count (see [specular microscopy](link:20.2)) can help plan surgery." },
    { type: "heading", text: "Symptoms" },
    { type: "item", text: "Hazy, cloudy or blurred vision" },
    { type: "item", text: "Glare and halos" },
    { type: "item", text: "Vision often worse in the morning" },
    { type: "item", text: "Discomfort or pain if surface blisters form" },
    { type: "heading", text: "How Is It Diagnosed?" },
    { type: "item", text: "Slit lamp examination shows a thickened, hazy cornea and folds in its inner layer" },
    { type: "item", text: "Pachymetry measures corneal thickness" },
    { type: "item", text: "Specular microscopy assesses endothelial cells, when the cornea is clear enough" },
    { type: "item", text: "Eye pressure measurement rules out pressure as a cause" },
    { type: "heading", text: "How Is It Treated?" },
    { type: "h3", text: "Early Swelling" },
    { type: "item", text: "Anti-inflammatory drops, often steroids, under supervision" },
    { type: "item", text: "Hypertonic saline drops or ointment to draw fluid out" },
    { type: "item", text: "Controlling eye pressure if raised" },
    { type: "item", text: "Time, as many corneas clear within weeks" },
    { type: "h3", text: "Persistent Swelling" },
    { type: "para", text: "If swelling continues beyond about three months despite treatment, the endothelium may not recover. This is sometimes called pseudophakic bullous keratopathy. Options include:" },
    { type: "item", text: "Endothelial keratoplasty (DMEK or DSEK): replaces the damaged inner layer with healthy donor tissue, often restoring good vision" },
    { type: "item", text: "Bandage contact lenses for pain from surface blisters" },
    { type: "item", text: "Full-thickness transplant if there is scarring" },
    { type: "para", text: "Read more about [corneal transplant types](/blog/dmek-vs-dsek-vs-dalk-vs-pk/)." },
    { type: "heading", text: "Early and Persistent Swelling Compared" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Early swelling", "Persistent swelling"],
      rows: [
        ["Timing", "First days to weeks", "Beyond about three months"],
        ["Usual cause", "Surgical stress", "Endothelium cannot recover"],
        ["Treatment", "Drops and time", "Possible endothelial keratoplasty"],
        ["Outlook", "Usually clears", "Good with a partial transplant in many cases"],
      ],
    },
    { type: "heading", text: "Can It Be Prevented?" },
    { type: "para", text: "In people with known corneal risk, careful planning helps:" },
    { type: "item", text: "Specular microscopy before surgery" },
    { type: "item", text: "Protective viscoelastic substances during surgery" },
    { type: "item", text: "Techniques that reduce ultrasound energy" },
    { type: "item", text: "Considering combined cataract surgery and endothelial keratoplasty when the endothelium is very weak" },
    { type: "heading", text: "When to Seek Urgent Care" },
    { type: "para", text: "Contact your eye doctor promptly if you have increasing pain, redness, reduced vision or discharge after cataract surgery, as these may signal infection or high pressure." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Mild corneal swelling after cataract surgery is common and usually temporary." },
    { type: "item", text: "Weak endothelium raises the risk of persistent swelling." },
    { type: "item", text: "Drops and time resolve most cases." },
    { type: "item", text: "DMEK or DSEK can treat persistent swelling." },
    { type: "item", text: "Pre-surgery corneal assessment helps prevent problems." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on endothelial disease, read our [Fuchs' Dystrophy guide](link:20.0). [Dr. Meeta Mungale](/doctors/meeta-mungale/), cornea specialist at [Mungale Eye Hospital](/contact-us/#book), manages corneal swelling after cataract surgery." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is it normal for my vision to be cloudy after cataract surgery?",
        a: [
          { type: "para", text: "Mild cloudiness in the first few days is common and often due to temporary corneal swelling. It usually improves within days to a couple of weeks. If cloudiness persists, worsens or comes with pain, contact your eye doctor for an examination." },
        ],
      },
      {
        q: "How long does corneal edema last after cataract surgery?",
        a: [
          { type: "para", text: "Most early corneal swelling clears within a few days to weeks. Swelling that lasts beyond about three months is less likely to resolve on its own and may need further treatment such as endothelial keratoplasty." },
        ],
      },
      {
        q: "What is pseudophakic bullous keratopathy?",
        a: [
          { type: "para", text: "It is persistent corneal swelling after cataract surgery caused by endothelial cell failure. The cornea stays cloudy and may form painful surface blisters. Endothelial keratoplasty, such as DMEK or DSEK, is the usual treatment to restore clarity." },
        ],
      },
      {
        q: "Can corneal edema be prevented if I have Fuchs' dystrophy?",
        a: [
          { type: "para", text: "The risk can be reduced with careful planning. Your surgeon may check endothelial cell count before surgery, use protective techniques and consider combining cataract surgery with endothelial keratoplasty in high-risk eyes. Discuss these options before surgery." },
        ],
      },
      {
        q: "Will I need a corneal transplant after cataract surgery?",
        a: [
          { type: "para", text: "Most people do not. Corneal swelling after cataract surgery usually clears with treatment. A partial transplant is needed only when swelling persists because the endothelium cannot recover. Modern endothelial keratoplasty offers good results in these cases." },
        ],
      },
      ],
    },
  ];
