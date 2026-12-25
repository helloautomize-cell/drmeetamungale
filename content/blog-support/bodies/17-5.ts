import type { BlogBlock } from "@/content/blog-bodies";

// Article 17.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "If your baby's eyes look unusually large, hazy or bluish-white, water a lot without discharge or the baby avoids light and squeezes their eyelids, see an eye doctor promptly. Childhood glaucoma is uncommon but serious, and timely treatment can protect vision." },
      ],
    },
    { type: "para", text: "Congenital glaucoma is glaucoma present at birth or developing in the first years of life, usually because the eye's drainage system did not develop normally. Childhood glaucoma also includes forms that appear later in childhood. Signs include unusually large or cloudy eyes, constant watering and strong sensitivity to light. Early diagnosis and treatment, usually surgery, give children the best chance of good vision." },
    { type: "heading", text: "What Causes Glaucoma in Children?" },
    { type: "h3", text: "Primary Congenital Glaucoma" },
    { type: "para", text: "The drainage angle, where fluid leaves the eye, did not form properly before birth. Fluid builds up, pressure rises and the soft infant eye stretches." },
    { type: "h3", text: "Juvenile Open-Angle Glaucoma" },
    { type: "para", text: "Appears in older children or teenagers and behaves more like adult open-angle glaucoma, often without symptoms." },
    { type: "h3", text: "Secondary Childhood Glaucoma" },
    { type: "para", text: "Linked with other conditions or events, such as:" },
    { type: "item", text: "Eye injuries" },
    { type: "item", text: "Inflammation inside the eye (uveitis)" },
    { type: "item", text: "Long-term steroid use" },
    { type: "item", text: "After childhood cataract surgery" },
    { type: "item", text: "Syndromes affecting the eye, such as Sturge-Weber or aniridia" },
    { type: "heading", text: "Signs Parents Should Watch For" },
    { type: "h3", text: "In Babies" },
    { type: "item", text: "Excessive watering without sticky discharge" },
    { type: "item", text: "Light sensitivity: baby turns away from light or keeps eyes closed" },
    { type: "item", text: "Eyelid squeezing or spasm" },
    { type: "item", text: "Large-looking eyes compared with other babies, or one eye larger than the other" },
    { type: "item", text: "Cloudy or hazy cornea, giving the eye a bluish-white appearance" },
    { type: "item", text: "Rubbing the eyes frequently" },
    { type: "h3", text: "In Older Children" },
    { type: "item", text: "Usually no symptoms early on" },
    { type: "item", text: "Gradual changes in vision or increasing myopia" },
    { type: "item", text: "Found during routine eye checks" },
    { type: "para", text: "Watering eyes in babies are very commonly due to a blocked tear duct, which is usually harmless. A blocked tear duct typically causes watering with some sticky discharge but not light sensitivity or enlarged, cloudy eyes. An eye examination helps tell the difference." },
    { type: "heading", text: "Watering Eye in a Baby: Blocked Tear Duct or Glaucoma?" },
    {
      type: "table",
      text: "",
      head: ["Sign", "Blocked tear duct", "Possible glaucoma"],
      rows: [
        ["Watering", "Common, often with sticky discharge", "Common, usually without discharge"],
        ["Light sensitivity", "No", "Yes, strong"],
        ["Eye size", "Normal", "May look large or one eye larger"],
        ["Cornea", "Clear", "May look cloudy or bluish-white"],
        ["Eyelid squeezing", "No", "Often"],
        ["Action", "See the doctor; often improves", "See an eye doctor promptly"],
      ],
    },
    { type: "heading", text: "How Is Childhood Glaucoma Diagnosed?" },
    { type: "para", text: "Examining infants can be challenging, so it may be done under sedation or anaesthesia. Tests include:" },
    { type: "item", text: "Eye pressure measurement" },
    { type: "item", text: "Corneal diameter and clarity" },
    { type: "item", text: "Gonioscopy to view the drainage angle" },
    { type: "item", text: "Optic nerve examination" },
    { type: "item", text: "Measurement of eye length and refraction" },
    { type: "heading", text: "How Is It Treated?" },
    { type: "h3", text: "Surgery" },
    { type: "para", text: "Surgery is usually the main treatment for congenital glaucoma. Procedures aim to open or bypass the faulty drainage angle. Some children need more than one procedure." },
    { type: "h3", text: "Eye Drops" },
    { type: "para", text: "Used to lower pressure before surgery or alongside it, with careful selection because some drops are not suitable for infants." },
    { type: "h3", text: "Treatment of Related Problems" },
    { type: "para", text: "Children often need glasses for refractive errors and treatment for lazy eye (amblyopia) to help vision develop fully." },
    { type: "heading", text: "Long-Term Care" },
    { type: "para", text: "Childhood glaucoma needs lifelong monitoring. Pressure can rise again years later, so regular follow-up is essential even when the child is doing well." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Congenital glaucoma is caused by abnormal development of the eye's drainage." },
    { type: "item", text: "Watch for watering, light sensitivity, large or cloudy eyes." },
    { type: "item", text: "A blocked tear duct is more common but looks different." },
    { type: "item", text: "Surgery is usually the main treatment." },
    { type: "item", text: "Lifelong follow-up protects vision." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on glaucoma types, read our [Types of Glaucoma guide](link:17.0). If you notice any of these signs in your child, [Dr. Sachin Mungale](/doctors/sachin-mungale/), glaucoma specialist at [Mungale Eye Hospital](/contact-us/#book), can advise on evaluation and referral." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How common is glaucoma in babies?",
        a: [
          { type: "para", text: "Congenital glaucoma is rare compared with adult glaucoma, but it is one of the important causes of preventable vision loss in children. Because early treatment makes a big difference, parents should seek an eye examination promptly if they notice warning signs." },
        ],
      },
      {
        q: "How can I tell a blocked tear duct from glaucoma?",
        a: [
          { type: "para", text: "A blocked tear duct usually causes watering with sticky yellowish discharge and crusting, without light sensitivity. Glaucoma often causes watering without discharge, strong light sensitivity, eyelid squeezing and large or cloudy-looking eyes. An eye examination is the reliable way to tell them apart." },
        ],
      },
      {
        q: "Can childhood glaucoma be cured?",
        a: [
          { type: "para", text: "Surgery can often control pressure well, but childhood glaucoma usually needs lifelong monitoring, and some children need further procedures. Many children treated early go on to have useful vision. Correcting refractive errors and treating lazy eye also help vision develop." },
        ],
      },
      {
        q: "Is congenital glaucoma inherited?",
        a: [
          { type: "para", text: "Some cases run in families, and certain genes have been linked to primary congenital glaucoma. Many cases occur without a family history. If a child in the family has congenital glaucoma, siblings and future children should have early eye examinations." },
        ],
      },
      {
        q: "Will my child need glasses after glaucoma surgery?",
        a: [
          { type: "para", text: "Many children with glaucoma need glasses because the stretched eye often becomes short-sighted or develops astigmatism. Correcting vision with glasses is important for normal visual development. Some children also need patching to treat lazy eye." },
        ],
      },
      ],
    },
  ];
