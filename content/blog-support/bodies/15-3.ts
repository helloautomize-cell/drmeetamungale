import type { BlogBlock } from "@/content/blog-bodies";

// Article 15.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Rubbing puts repeated pressure on the cornea and may weaken its collagen structure over time. In people with a genetic tendency, allergies or thin corneas, this can contribute to keratoconus developing or progressing. Treating allergy, using cold compresses and gently stopping the habit reduce this risk." },
      ],
    },
    { type: "para", text: "Frequent, forceful eye rubbing is a well-recognised risk factor for keratoconus, a condition in which the cornea thins and bulges into a cone shape. Children and teenagers with eye allergies rub their eyes often, which is why controlling itching and breaking the rubbing habit is an important way to protect the cornea." },
    { type: "heading", text: "What Is Keratoconus?" },
    { type: "para", text: "Keratoconus is a condition in which the cornea, normally dome-shaped, gradually thins and bulges forward. This causes irregular astigmatism, blurred and distorted vision and frequent changes in spectacle power. It usually begins in the teenage years or early twenties. Our [keratoconus guide](/blog/keratoconus-symptoms-causes-diagnosis-treatment/) explains it in detail." },
    { type: "heading", text: "How Does Eye Rubbing Affect the Cornea?" },
    { type: "para", text: "When you rub your eyes, pressure is transmitted directly to the cornea. Repeated rubbing may:" },
    { type: "item", text: "Mechanically stress and weaken corneal collagen fibres" },
    { type: "item", text: "Raise eye pressure briefly with each rub" },
    { type: "item", text: "Increase inflammatory chemicals on the eye surface" },
    { type: "item", text: "Thin the corneal surface over time" },
    { type: "para", text: "The effect builds with how often, how hard and how long a person rubs. Knuckle rubbing is especially forceful." },
    { type: "heading", text: "Who Is Most at Risk?" },
    { type: "item", text: "Children and teens with eye allergies or vernal keratoconjunctivitis" },
    { type: "item", text: "People with a family history of keratoconus" },
    { type: "item", text: "People with eczema, asthma or hay fever" },
    { type: "item", text: "People with Down syndrome" },
    { type: "item", text: "Anyone with a habit of rubbing when tired or stressed" },
    { type: "para", text: "Children with [vernal keratoconjunctivitis](link:15.2) are especially prone to rubbing." },
    { type: "heading", text: "Signs That Rubbing May Be Affecting the Cornea" },
    { type: "item", text: "Spectacle number changing often, especially rising cylinder or astigmatism" },
    { type: "item", text: "Blurred or distorted vision even with new glasses" },
    { type: "item", text: "Ghost images or streaks around lights" },
    { type: "item", text: "Increased glare and light sensitivity" },
    { type: "para", text: "If these appear, [corneal topography](/answers/corneal-topography-tomography-test/) can detect early keratoconus. Early diagnosis allows treatments such as [corneal cross-linking (C3R)](/blog/c3r-cxl-keratoconus-corneal-cross-linking/) to be considered to slow progression." },
    { type: "heading", text: "How to Stop Rubbing Your Eyes" },
    { type: "h3", text: "Treat the Itch" },
    { type: "para", text: "Most rubbing starts with itching. Effective anti-allergy drops prescribed by an eye doctor reduce the urge to rub." },
    { type: "para", text: "Our guide to [anti-allergy eye drops](link:15.4) explains the options." },
    { type: "h3", text: "Use Cold Compresses" },
    { type: "para", text: "A clean, cold compress gives quick relief and replaces the rubbing reflex." },
    { type: "h3", text: "Keep Lubricating Drops Handy" },
    { type: "para", text: "Preservative-free tears can soothe irritation and wash away allergens." },
    { type: "h3", text: "Practical Habits for Children" },
    { type: "item", text: "Keep nails short and clean" },
    { type: "item", text: "Offer a cool cloth or chilled drop instead of scolding" },
    { type: "item", text: "Use gentle reminders and praise progress" },
    { type: "item", text: "Address tiredness and screen time, which can trigger rubbing" },
    { type: "item", text: "Consider a soft eye shield at night if rubbing happens during sleep, as advised by a doctor" },
    { type: "heading", text: "Replacing the Rub: Simple Swaps for Children" },
    {
      type: "table",
      text: "",
      head: ["When the urge to rub comes", "Try this instead"],
      rows: [
        ["Eyes itch in the evening", "A clean, cool, damp cloth held over closed eyes"],
        ["Eyes feel gritty or tired after screens", "A break, then preservative-free lubricating drops"],
        ["Child rubs while sleepy", "A calm bedtime routine and a wash of the face before sleep"],
        ["Rubbing during sleep", "Short nails, treat the allergy, ask the doctor about a soft night-time eye shield"],
        ["Itch will not settle", "An eye check, as the allergy may need better drops"],
      ],
    },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an eye examination if your child rubs their eyes frequently, has allergies that are not controlled or shows changing vision. Earlier checks are recommended for children with a family history of keratoconus." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Eye rubbing is linked with keratoconus." },
    { type: "item", text: "Allergic children and teens are most at risk." },
    { type: "item", text: "Treating itching is the most effective way to reduce rubbing." },
    { type: "item", text: "Changing astigmatism may be an early sign of keratoconus." },
    { type: "item", text: "Early detection allows treatment to slow progression." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on allergic eye disease, read our [Eye Allergies guide](link:15.0). At [Mungale Eye Hospital](/contact-us/#book), [Dr. Meeta Mungale](/doctors/meeta-mungale/) screens children with allergies for early corneal changes." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can occasional eye rubbing cause keratoconus?",
        a: [
          { type: "para", text: "Gentle, occasional rubbing is unlikely to cause keratoconus on its own. The risk is linked with frequent, forceful rubbing over months or years, particularly in people with allergies, a family history or other risk factors. Reducing habitual rubbing is still a sensible step for eye health." },
        ],
      },
      {
        q: "How do I stop my child from rubbing their eyes at night?",
        a: [
          { type: "para", text: "Treating the underlying allergy is the first step. Cold compresses before bed, preservative-free drops, clean bedding and short nails also help. Some children rub during sleep without realising. In such cases, an eye doctor may suggest protective measures like a soft eye shield." },
        ],
      },
      {
        q: "Is keratoconus caused only by eye rubbing?",
        a: [
          { type: "para", text: "No. Keratoconus is believed to result from a combination of genetic, biochemical and environmental factors. Eye rubbing is one of the main risk factors that can be changed. Some people develop keratoconus without significant rubbing, while many people who rub do not develop it." },
        ],
      },
      {
        q: "Can stopping eye rubbing stop keratoconus from getting worse?",
        a: [
          { type: "para", text: "Stopping rubbing is strongly recommended because continued rubbing is linked with progression. However, it may not halt progression completely. Corneal cross-linking is often recommended for progressive keratoconus. Your eye doctor will advise based on corneal measurements over time." },
        ],
      },
      {
        q: "At what age should children with allergies be screened for keratoconus?",
        a: [
          { type: "para", text: "There is no fixed age, but children with persistent eye allergies, frequent rubbing, rising astigmatism or a family history benefit from corneal topography during school years. Your eye doctor can recommend when to start and how often to repeat screening." },
        ],
      },
      ],
    },
  ];
