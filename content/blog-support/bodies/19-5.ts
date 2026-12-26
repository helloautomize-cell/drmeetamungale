import type { BlogBlock } from "@/content/blog-bodies";

// Article 19.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Before surgery, your eye doctor will check your retina for diabetic retinopathy and macular oedema and may treat these first. Stable blood sugar lowers the risk of infection and swelling. After surgery, regular checks help detect any retinal changes early." },
      ],
    },
    { type: "para", text: "People with diabetes are more likely to develop cataracts, often at a younger age. Cataract surgery is usually safe and effective for diabetics, but it needs extra precautions: good blood sugar control, a careful retinal examination before surgery and closer follow-up afterwards to watch for macular swelling and diabetic retinopathy." },
    { type: "heading", text: "Why Diabetes Affects Cataract Surgery" },
    { type: "para", text: "High blood sugar affects the lens, retina and blood vessels in the eye. It can:" },
    { type: "item", text: "Speed up cataract formation" },
    { type: "item", text: "Cause diabetic retinopathy, damage to retinal blood vessels" },
    { type: "item", text: "Cause diabetic macular oedema, swelling in the central retina" },
    { type: "item", text: "Slow healing and raise infection risk" },
    { type: "para", text: "Cataract surgery itself can sometimes worsen existing retinopathy or macular swelling, which is why planning matters. Read our [diabetic retinopathy guide](/blog/diabetic-retinopathy-symptoms-screening-stages-treatment/) for background." },
    { type: "heading", text: "Before Surgery" },
    { type: "h3", text: "Retinal Examination" },
    { type: "para", text: "A dilated eye examination and often an OCT scan check the retina and macula. If there is active retinopathy or macular oedema, it may be treated with laser or injections before cataract surgery." },
    { type: "h3", text: "Blood Sugar Control" },
    { type: "para", text: "Your eye surgeon may ask for recent blood sugar readings or an HbA1c test. Very high readings may lead to postponing surgery until control improves. Work with your physician to keep sugar levels stable." },
    { type: "h3", text: "Medicines" },
    { type: "para", text: "Follow the instructions of your surgeon and physician about diabetes medicines and meals on the day of surgery. Do not change or skip them on your own." },
    { type: "h3", text: "Lens Choice" },
    { type: "para", text: "Multifocal lenses may not suit people with diabetic macular disease because they can reduce contrast. Monofocal lenses are often preferred, though this depends on retinal health." },
    { type: "heading", text: "During Surgery" },
    { type: "para", text: "Modern phacoemulsification uses a small incision and is well tolerated. People with diabetes may have smaller pupils, which surgeons manage with drops or devices." },
    { type: "heading", text: "After Surgery" },
    { type: "h3", text: "Watch for Macular Swelling" },
    { type: "para", text: "Cystoid macular oedema is more common in diabetics. Your doctor may prescribe anti-inflammatory drops for a longer period and check the macula with OCT at follow-up." },
    { type: "para", text: "Late blur can also have other causes, described in [blurry vision months after cataract surgery](link:19.2)." },
    { type: "h3", text: "Retinopathy Monitoring" },
    { type: "para", text: "Cataract surgery can sometimes speed up retinopathy progression. Regular retinal examinations in the months after surgery are important." },
    { type: "h3", text: "Infection Precautions" },
    { type: "item", text: "Use prescribed drops exactly as directed" },
    { type: "item", text: "Keep the eye clean and avoid rubbing" },
    { type: "item", text: "Avoid dusty places and swimming in the early weeks" },
    { type: "item", text: "Report increasing pain, redness or reduced vision immediately" },
    { type: "h3", text: "Blood Sugar" },
    { type: "para", text: "Keep sugar levels well controlled during recovery to support healing." },
    { type: "heading", text: "Diabetic Cataract Surgery Checklist" },
    {
      type: "table",
      text: "",
      head: ["Stage", "What is checked or done", "Why"],
      rows: [
        ["Before", "Dilated retinal examination and OCT", "To find retinopathy and macular swelling"],
        ["Before", "Recent sugar readings or HbA1c", "Poor control raises risks"],
        ["Before", "Treat retina first if needed", "Laser or injections may be advised"],
        ["After", "Anti-inflammatory drops, sometimes longer", "Reduces macular swelling risk"],
        ["After", "OCT and retinal review", "Catches swelling and retinopathy changes"],
      ],
    },
    { type: "heading", text: "When to Seek Urgent Care" },
    { type: "para", text: "Contact your eye doctor immediately for:" },
    { type: "item", text: "Increasing pain or redness" },
    { type: "item", text: "Sudden drop in vision" },
    { type: "item", text: "Discharge from the eye" },
    { type: "item", text: "Flashes, floaters or a curtain over vision" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Diabetics often develop cataracts earlier." },
    { type: "item", text: "A retinal check before surgery is essential." },
    { type: "item", text: "Good blood sugar control lowers complication risk." },
    { type: "item", text: "Macular swelling is more common and needs monitoring." },
    { type: "item", text: "Regular follow-up protects long-term vision." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on long-term care, read our [After Cataract Surgery guide](link:19.0). Our cataract team at [Mungale Eye Hospital](/contact-us/#book), Kothi, Vadodara, plans surgery carefully for patients with diabetes." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is cataract surgery safe for diabetics?",
        a: [
          { type: "para", text: "Yes. Cataract surgery is generally safe and effective for people with diabetes. Extra precautions, such as a careful retinal examination before surgery and good blood sugar control, help reduce risks. Closer follow-up afterwards helps detect macular swelling or retinopathy changes early." },
        ],
      },
      {
        q: "What blood sugar level is needed for cataract surgery?",
        a: [
          { type: "para", text: "There is no single cut-off for everyone. Surgeons generally prefer stable, reasonably controlled blood sugar to reduce infection and swelling risk. Very high readings may lead to postponing surgery. Your eye surgeon and physician will advise on suitable targets for you." },
        ],
      },
      {
        q: "Can cataract surgery worsen diabetic retinopathy?",
        a: [
          { type: "para", text: "In some people, cataract surgery can speed up the progression of existing diabetic retinopathy or macular oedema. That is why retinal assessment and treatment before surgery, and regular checks afterwards, are important. Many diabetics have surgery without retinal worsening." },
        ],
      },
      {
        q: "Do diabetics heal slower after cataract surgery?",
        a: [
          { type: "para", text: "People with diabetes may heal more slowly and have a slightly higher risk of infection and inflammation. Using prescribed drops carefully, keeping blood sugar stable and attending follow-up visits support good healing." },
        ],
      },
      {
        q: "Which lens is best for diabetics having cataract surgery?",
        a: [
          { type: "para", text: "The best lens depends on retinal health. People with diabetic macular disease often do better with monofocal lenses, as multifocal lenses can reduce contrast. Your surgeon will recommend a lens after examining your retina and discussing your needs." },
        ],
      },
      ],
    },
  ];
