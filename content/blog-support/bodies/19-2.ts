import type { BlogBlock } from "@/content/blog-bodies";

// Article 19.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "If your vision was good after surgery but has become blurry over time, book an eye check. Gradual blurring is usually not urgent but should not be ignored. Sudden blurring with flashes, floaters, pain or redness needs immediate attention." },
      ],
    },
    { type: "para", text: "Blurry vision months after cataract surgery is most often caused by posterior capsule opacification (PCO), a clouding of the membrane behind the lens implant. Other common causes include dry eye, a change in glasses prescription, swelling of the central retina (macular oedema) and other eye conditions such as glaucoma or diabetic retinopathy. Most causes are treatable once identified." },
    { type: "heading", text: "Common Causes of Blurry Vision After Cataract Surgery" },
    { type: "h3", text: "1. Posterior Capsule Opacification (PCO)" },
    { type: "para", text: "The most common cause. The thin capsule behind the lens implant gradually becomes cloudy, causing haze and glare. A quick YAG laser procedure usually restores clear vision." },
    { type: "para", text: "Clouding behind the lens is treated with a laser, as explained in [YAG laser after cataract surgery](link:19.1)." },
    { type: "h3", text: "2. Dry Eye" },
    { type: "para", text: "Cataract surgery can worsen dry eye, especially in older adults and people who already had dry eye. Vision may fluctuate, often improving with blinking. Lubricating drops and treating eyelid inflammation help. Read more in our [dry eye guide](/blog/can-dry-eyes-cause-blurry-vision/)." },
    { type: "h3", text: "3. Change in Prescription" },
    { type: "para", text: "Your glasses prescription may change slightly after surgery or over time. An updated prescription can sharpen vision." },
    { type: "h3", text: "4. Residual Astigmatism" },
    { type: "para", text: "If astigmatism was not fully corrected, vision may be slightly blurred or distorted. Glasses, contact lenses or sometimes laser correction can help." },
    { type: "h3", text: "5. Cystoid Macular Oedema (CMO)" },
    { type: "para", text: "Swelling of the central retina that may appear weeks to months after surgery. It causes blurred or distorted central vision. It is more common in people with diabetes or uveitis and is usually treated with drops." },
    { type: "h3", text: "6. Corneal Swelling" },
    { type: "para", text: "People with weak corneal endothelial cells, such as those with Fuchs' dystrophy, may have persistent corneal swelling causing blurred vision, often worse in the morning." },
    { type: "para", text: "Read more in [corneal edema after cataract surgery](link:20.3)." },
    { type: "h3", text: "7. Other Eye Conditions" },
    { type: "para", text: "Glaucoma, diabetic retinopathy and age-related macular degeneration can develop or progress independently of cataract surgery." },
    { type: "h3", text: "8. Lens Position Changes" },
    { type: "para", text: "Rarely, the lens implant can shift, causing blurred or double vision." },
    { type: "heading", text: "Causes of Late Blurring at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Cause", "Typical clue", "Usual treatment"],
      rows: [
        ["PCO", "Slow haze and glare, like the old cataract", "YAG laser"],
        ["Dry eye", "Fluctuating, gritty, better after blinking", "Lubricants, lid care"],
        ["Prescription change", "Blur at one distance", "New glasses"],
        ["Residual astigmatism", "Slight distortion, ghosting", "Glasses, contact lenses or laser"],
        ["Macular oedema", "Blur or distortion in the centre", "Anti-inflammatory drops, sometimes injections"],
        ["Corneal swelling", "Morning blur", "Drops, sometimes transplant"],
        ["Lens position change", "Blur or double vision", "Surgical review"],
      ],
    },
    { type: "heading", text: "When Is It Urgent?" },
    { type: "para", text: "Seek immediate care if blurred vision comes with:" },
    { type: "item", text: "Sudden flashes of light" },
    { type: "item", text: "A shower of new floaters" },
    { type: "item", text: "A curtain or shadow over vision" },
    { type: "item", text: "Eye pain or increasing redness" },
    { type: "item", text: "Sudden significant vision loss" },
    { type: "para", text: "These may indicate retinal detachment, infection or high eye pressure." },
    { type: "heading", text: "How Is the Cause Found?" },
    { type: "para", text: "An eye examination includes:" },
    { type: "item", text: "Vision and refraction tests" },
    { type: "item", text: "Slit lamp examination of the cornea, lens implant and capsule" },
    { type: "item", text: "Dilated retinal examination" },
    { type: "item", text: "Eye pressure measurement" },
    { type: "item", text: "OCT scan of the macula if swelling is suspected" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "PCO is the most common cause of later blurring." },
    { type: "item", text: "Dry eye and prescription changes are also common." },
    { type: "item", text: "Macular swelling and corneal issues need specific treatment." },
    { type: "item", text: "Sudden blurring with flashes, floaters or pain is urgent." },
    { type: "item", text: "An eye examination identifies the cause." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on long-term care, read our [After Cataract Surgery guide](link:19.0), or book a check at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is it normal for vision to get blurry again after cataract surgery?",
        a: [
          { type: "para", text: "Gradual blurring months or years later is common and is usually caused by posterior capsule opacification, which is easily treated with YAG laser. It is not normal to simply accept blurred vision, though, so an eye examination is recommended to confirm the cause." },
        ],
      },
      {
        q: "Can dry eye cause blurry vision after cataract surgery?",
        a: [
          { type: "para", text: "Yes. Dry eye is common after cataract surgery and can cause blurred or fluctuating vision that improves when you blink. Lubricating drops and treating eyelid inflammation often help. Your eye doctor can assess your tear film and suggest suitable treatment." },
        ],
      },
      {
        q: "How long after cataract surgery can PCO develop?",
        a: [
          { type: "para", text: "PCO can develop months to years after cataract surgery. Some people never develop it, while others notice symptoms within the first couple of years. Regular eye checks help detect it early, and YAG laser can be done whenever it affects vision." },
        ],
      },
      {
        q: "Can blurry vision after cataract surgery be corrected with glasses?",
        a: [
          { type: "para", text: "If blurring is due to a prescription change or residual astigmatism, glasses can help. If it is caused by PCO, dry eye, macular swelling or corneal problems, glasses alone will not fix it. An eye examination can find the specific cause." },
        ],
      },
      {
        q: "What is macular oedema after cataract surgery?",
        a: [
          { type: "para", text: "Macular oedema is swelling of the central part of the retina that can occur weeks to months after cataract surgery. It causes blurred or distorted central vision. It is usually treated with anti-inflammatory eye drops and often improves over time." },
        ],
      },
      ],
    },
  ];
