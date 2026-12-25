import type { BlogBlock } from "@/content/blog-bodies";

// Article 17.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Pseudoexfoliation syndrome (PXF) is the presence of these deposits. Many people with PXF go on to develop glaucoma. It is usually found during a slit lamp examination, often in people over 60. Treatment includes eye drops, laser and surgery, with careful planning before cataract surgery." },
      ],
    },
    { type: "para", text: "Pseudoexfoliation glaucoma is a type of secondary open-angle glaucoma. It occurs when a white, flaky material builds up on the lens and other structures inside the eye and clogs the drainage system, raising eye pressure. It tends to cause higher and more fluctuating pressure than primary open-angle glaucoma and can make cataract surgery more complex." },
    { type: "heading", text: "What Is Pseudoexfoliation Syndrome?" },
    { type: "para", text: "PXF is an age-related condition in which an abnormal protein material is produced and deposited in the eye. It appears as white, dandruff-like flakes on the front surface of the lens and the edge of the pupil. The same material is found in other parts of the body, though its significance outside the eye is still being studied." },
    { type: "para", text: "It can affect one or both eyes, often starting in one." },
    { type: "heading", text: "How Does It Cause Glaucoma?" },
    { type: "para", text: "The flaky material and pigment released from the iris collect in the trabecular meshwork, the eye's drainage tissue. This blocks outflow and raises eye pressure. Over time, high pressure damages the optic nerve." },
    { type: "heading", text: "Who Is at Risk?" },
    { type: "item", text: "People over 60" },
    { type: "item", text: "Those with a family history of PXF" },
    { type: "item", text: "Certain populations: rates vary widely, with higher rates reported in parts of Scandinavia, the Mediterranean and some regions of India" },
    { type: "item", text: "People with significant lifetime sun exposure, in some studies" },
    { type: "heading", text: "What Are the Symptoms?" },
    { type: "para", text: "Like most open-angle glaucoma, there are often no symptoms early on. Side vision loss develops gradually. Because pressure can be high and fluctuate, progression may be faster than in primary open-angle glaucoma." },
    { type: "heading", text: "Pseudoexfoliation Glaucoma Compared With Primary Open-Angle Glaucoma" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Primary open-angle glaucoma", "Pseudoexfoliation glaucoma"],
      rows: [
        ["Eye pressure", "Moderately raised", "Often higher"],
        ["Pressure swings", "Smaller", "Larger"],
        ["Speed of progression", "Usually slow", "Can be faster"],
        ["Response to SLT", "Good", "Often good at first"],
        ["Cataract surgery", "Standard planning", "Extra planning needed"],
        ["Other eye", "Monitor", "Monitor closely, as the second eye may develop it later"],
      ],
    },
    { type: "heading", text: "How Is It Diagnosed?" },
    { type: "item", text: "Slit lamp examination shows flaky deposits on the lens, especially after pupil dilation" },
    { type: "item", text: "Eye pressure measurement" },
    { type: "item", text: "Gonioscopy to view the angle, which may show increased pigment" },
    { type: "item", text: "Optic nerve examination, OCT and visual field tests" },
    { type: "heading", text: "How Is It Treated?" },
    { type: "h3", text: "Eye Drops" },
    { type: "para", text: "Pressure-lowering drops are usually the first step." },
    { type: "h3", text: "Laser Trabeculoplasty" },
    { type: "para", text: "SLT often works well in PXF glaucoma, at least initially, as the drainage tissue is heavily pigmented." },
    { type: "para", text: "Read more in [SLT laser versus eye drops](link:18.4)." },
    { type: "h3", text: "Surgery" },
    { type: "para", text: "If drops and laser are not enough, trabeculectomy or drainage devices may be needed." },
    { type: "heading", text: "Why Does PXF Matter for Cataract Surgery?" },
    { type: "para", text: "People with PXF commonly develop cataracts. The condition can:" },
    { type: "item", text: "Weaken the zonules, the fine fibres holding the lens in place" },
    { type: "item", text: "Cause the pupil to dilate poorly" },
    { type: "item", text: "Raise the risk of complications during surgery" },
    { type: "item", text: "Increase the chance of the lens implant shifting years later" },
    { type: "para", text: "Experienced surgeons plan carefully, using special techniques and devices when needed. Cataract surgery can also help lower eye pressure in some people with PXF. Read about [cataract surgery](/blog/cataract-surgery-guide/) for more general information." },
    { type: "heading", text: "Living With PXF" },
    { type: "item", text: "Attend regular eye checks, as pressure can change quickly" },
    { type: "item", text: "Use drops consistently" },
    { type: "item", text: "Tell your cataract surgeon about your diagnosis" },
    { type: "item", text: "Have the other eye monitored, even if it looks unaffected" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "PXF causes flaky deposits that can block eye drainage." },
    { type: "item", text: "It can lead to high, fluctuating pressure and faster progression." },
    { type: "item", text: "It is often detected on routine slit lamp examination." },
    { type: "item", text: "Drops, SLT and surgery are treatment options." },
    { type: "item", text: "Cataract surgery needs extra planning in PXF eyes." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on glaucoma types, read our [Types of Glaucoma guide](link:17.0). At [Mungale Eye Hospital](/contact-us/#book), [Dr. Sachin Mungale](/doctors/sachin-mungale/) manages PXF glaucoma and plans cataract surgery in these eyes." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Does everyone with pseudoexfoliation get glaucoma?",
        a: [
          { type: "para", text: "No. Not everyone with pseudoexfoliation syndrome develops glaucoma, but the risk is significantly higher than in people without it. Regular eye pressure checks and optic nerve monitoring help detect glaucoma early if it develops." },
        ],
      },
      {
        q: "Can pseudoexfoliation be cured?",
        a: [
          { type: "para", text: "There is currently no treatment that removes the flaky material or stops it forming. Treatment focuses on controlling eye pressure to protect the optic nerve. With regular monitoring and appropriate treatment, most people keep useful vision." },
        ],
      },
      {
        q: "Is cataract surgery risky with pseudoexfoliation?",
        a: [
          { type: "para", text: "Cataract surgery in PXF eyes carries a somewhat higher risk of complications because the lens support fibres may be weak and the pupil may not dilate well. Experienced surgeons use specific techniques to reduce these risks. Most patients still have successful outcomes." },
        ],
      },
      {
        q: "Why is pressure harder to control in PXF glaucoma?",
        a: [
          { type: "para", text: "The flaky material and pigment continuously clog the drainage tissue, so pressure can be high and fluctuate more than in primary open-angle glaucoma. This may require more medications, earlier laser or surgery and more frequent monitoring." },
        ],
      },
      {
        q: "Should my family be checked if I have pseudoexfoliation?",
        a: [
          { type: "para", text: "Pseudoexfoliation can run in families. It is reasonable for close relatives over 50 to have regular eye examinations including slit lamp assessment and pressure checks. Early detection allows earlier treatment if glaucoma develops." },
        ],
      },
      ],
    },
  ];
