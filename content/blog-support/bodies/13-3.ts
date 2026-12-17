import type { BlogBlock } from "@/content/blog-bodies";

// Article 13.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Both options correct vision and may slow myopia progression. Glasses are simple, non-invasive and suitable for younger children. Ortho-K offers glasses-free daytime vision but requires strict hygiene because lenses are worn during sleep. The choice depends on age, prescription, lifestyle and how well the family can manage lens care." },
      ],
    },
    { type: "para", text: "Myopia control glasses and orthokeratology (ortho-K) lenses are optical treatments designed to slow how quickly short-sightedness increases in children. Myopia control glasses are worn during the day like normal spectacles. Ortho-K lenses are rigid contact lenses worn overnight that reshape the cornea so the child can see without glasses during the day." },
    { type: "heading", text: "How Do Optical Myopia Control Treatments Work?" },
    { type: "para", text: "Ordinary glasses focus light clearly on the centre of the retina. Research suggests that light focused behind the retina in the peripheral areas may encourage the eye to keep growing longer. Myopia control lenses aim to create a different peripheral focus, called myopic defocus, which may send a signal to slow eye growth." },
    { type: "heading", text: "What Are Myopia Control Glasses?" },
    { type: "para", text: "These spectacle lenses look like regular lenses but have a special design. The central zone corrects distance vision, while surrounding areas contain small lenslets or zones that create peripheral defocus." },
    { type: "h3", text: "Advantages" },
    { type: "item", text: "Non-invasive and easy to start" },
    { type: "item", text: "Suitable for younger children" },
    { type: "item", text: "No contact lens hygiene concerns" },
    { type: "item", text: "Same handling as normal glasses" },
    { type: "h3", text: "Considerations" },
    { type: "item", text: "Must be worn consistently, ideally all waking hours" },
    { type: "item", text: "Some children notice slight blur when looking through the edges at first" },
    { type: "item", text: "Lenses cost more than standard single vision lenses" },
    { type: "item", text: "Frames must fit well so the child looks through the correct zone" },
    { type: "heading", text: "What Is Orthokeratology?" },
    { type: "para", text: "Ortho-K lenses are custom-fitted rigid gas permeable lenses worn during sleep. They gently flatten the central cornea overnight. After removal in the morning, the child usually sees clearly for the day. The peripheral corneal shape created by ortho-K is also thought to produce myopic defocus." },
    { type: "h3", text: "Advantages" },
    { type: "item", text: "Clear daytime vision without glasses or lenses" },
    { type: "item", text: "Useful for children active in sports or swimming" },
    { type: "item", text: "May slow myopia progression" },
    { type: "h3", text: "Considerations" },
    { type: "item", text: "Overnight lens wear carries a risk of corneal infection" },
    { type: "item", text: "Requires strict hygiene and parental supervision" },
    { type: "item", text: "Effect wears off if lenses are stopped, and vision returns to the original myopia" },
    { type: "item", text: "Regular follow-up visits are essential" },
    { type: "item", text: "Fitting is more involved and costs more" },
    { type: "heading", text: "Myopia Control Glasses vs Ortho-K at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Myopia control glasses", "Ortho-K lenses"],
      rows: [
        ["When worn", "All waking hours", "Overnight only"],
        ["Daytime vision", "Through the glasses", "Usually clear without correction"],
        ["Suitable age", "Younger children upwards", "Children mature enough for lens care, with parent supervision"],
        ["Infection risk", "None from the lenses", "Small, mainly from poor hygiene"],
        ["If stopped", "Normal glasses resume", "Vision returns to previous myopia within days to weeks"],
        ["Follow-up", "Every six months typically", "More frequent, especially at the start"],
      ],
    },
    { type: "heading", text: "Which Option Is Right for My Child?" },
    { type: "para", text: "Myopia control glasses may suit younger children, families who prefer a simple option or children not ready for contact lens handling." },
    { type: "para", text: "Ortho-K may suit motivated older children and teenagers with reliable hygiene habits, active lifestyles or a strong preference for glasses-free days." },
    { type: "para", text: "Your eye doctor may also discuss [low-dose atropine drops](link:13.2), alone or combined with optical treatment." },
    { type: "heading", text: "When to Seek Urgent Care With Ortho-K" },
    { type: "para", text: "Remove the lenses and contact your eye doctor the same day if your child has eye pain, redness that does not settle, light sensitivity, discharge or blurred vision. These may be early signs of a [corneal infection](/blog/contact-lenses-corneal-ulcer-risk/)." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Myopia control glasses and ortho-K both aim to slow progression." },
    { type: "item", text: "Glasses are simple and suitable for younger children." },
    { type: "item", text: "Ortho-K gives daytime freedom but needs strict hygiene." },
    { type: "item", text: "Consistent use and regular follow-up are essential." },
    { type: "item", text: "Pain or redness with ortho-K needs same-day care." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a complete overview, read our [Myopia in Children guide](link:13.0). Our team at [Mungale Eye Hospital](/contact-us/#book) can help you weigh these options for your child." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Are myopia control glasses better than normal glasses?",
        a: [
          { type: "para", text: "Both correct distance vision, but myopia control glasses are designed to also slow how quickly myopia increases. Normal single vision glasses do not have this effect. Myopia control glasses cost more and need consistent wear, so your eye doctor will consider whether the potential benefit suits your child's situation." },
        ],
      },
      {
        q: "At what age can a child start ortho-K?",
        a: [
          { type: "para", text: "There is no fixed age, but children need to be mature enough to handle lenses with parental supervision and follow hygiene rules strictly. Many ortho-K wearers are school-age children and teenagers. Your eye doctor will assess your child's corneal shape, prescription and readiness before recommending it." },
        ],
      },
      {
        q: "What happens if my child stops wearing ortho-K lenses?",
        a: [
          { type: "para", text: "The corneal reshaping is temporary. Once lenses are stopped, the cornea gradually returns to its original shape, usually within days to weeks, and vision returns to the previous level of myopia. Stopping should be discussed with your eye doctor so glasses or alternative lenses can be arranged." },
        ],
      },
      {
        q: "Can my child wear myopia control glasses part-time?",
        a: [
          { type: "para", text: "These lenses work best when worn during most waking hours. Part-time wear reduces the time the eye receives the myopia control signal, which may reduce effectiveness. If your child finds them uncomfortable, discuss it with your eye doctor rather than reducing wear on your own." },
        ],
      },
      {
        q: "Is ortho-K painful?",
        a: [
          { type: "para", text: "Ortho-K lenses are rigid, so they may feel noticeable at first. Because they are worn while the eyes are closed during sleep, most children adapt within a few nights. Ongoing pain, redness or discomfort is not normal and should be checked promptly by the eye doctor." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[AAO: Myopia control in children](https://www.aao.org/eye-health/diseases/myopia-control-in-children)" },
  ];
