import type { BlogBlock } from "@/content/blog-bodies";

// Article 13.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Book an eye test if you notice any changes in how your child looks at things, holds books or devices, or performs in school. A first comprehensive eye examination is commonly recommended before school starts, with regular checks after that, or sooner if there is a family history of eye problems." },
      ],
    },
    { type: "para", text: "Children rarely complain about poor vision because they assume everyone sees the way they do. Common signs that a child needs an eye test include squinting, sitting close to screens, frequent eye rubbing, headaches, one eye turning in or out and difficulty reading the board at school. A full eye examination before starting school is a good habit, even if no problems are noticed." },
    { type: "heading", text: "Common Signs Your Child May Need an Eye Test" },
    { type: "h3", text: "Squinting or Closing One Eye" },
    { type: "para", text: "Children often squint to sharpen blurry vision or close one eye to see better. This can point to myopia, astigmatism or a difference in power between the eyes." },
    { type: "h3", text: "Sitting Close to the TV or Holding Books Close" },
    { type: "para", text: "This may suggest short-sightedness, especially if your child also struggles to see the board." },
    { type: "h3", text: "Frequent Eye Rubbing" },
    { type: "para", text: "Rubbing can signal tired eyes, allergies or focusing strain. Persistent rubbing should be checked, particularly as it is linked with [keratoconus](/blog/early-signs-keratoconus-corneal-topography/) in some children." },
    { type: "h3", text: "Headaches or Tired Eyes" },
    { type: "para", text: "Headaches after school, reading or screen time may be related to uncorrected vision." },
    { type: "h3", text: "Tilting the Head or Covering One Eye" },
    { type: "para", text: "This can be a sign of a muscle imbalance, double vision or a lazy eye." },
    { type: "h3", text: "An Eye That Turns In or Out" },
    { type: "para", text: "Misaligned eyes, known as squint or strabismus, need early assessment. Early treatment gives the best chance of normal vision development." },
    { type: "h3", text: "Poor School Performance or Short Attention" },
    { type: "para", text: "Difficulty reading, losing place on a page or avoiding close work can sometimes reflect vision problems." },
    { type: "h3", text: "Watery or Red Eyes, Light Sensitivity" },
    { type: "para", text: "These may suggest allergies, infection or other eye conditions. See our guide to [viral, bacterial and allergic conjunctivitis](link:14.1)." },
    { type: "heading", text: "At What Age Should a Child Have Their First Eye Test?" },
    { type: "para", text: "Babies and toddlers can be examined at any age if there is a concern, such as a white reflection in the pupil, a turned eye or unusual eye movements. Many eye doctors recommend:" },
    { type: "item", text: "A comprehensive eye examination before starting school" },
    { type: "item", text: "Regular checks during school years, often yearly for children with glasses" },
    { type: "item", text: "Earlier and more frequent checks if parents have high myopia, squint or childhood eye conditions" },
    { type: "para", text: "School screenings are helpful but cannot replace a full examination by an eye specialist." },
    { type: "heading", text: "What Happens During a Child's Eye Examination?" },
    { type: "item", text: "Vision check: using picture, number or letter charts suited to the child's age" },
    { type: "item", text: "Eye alignment and movement tests" },
    { type: "item", text: "Cycloplegic refraction: eye drops relax the focusing muscles to measure the true prescription" },
    { type: "item", text: "Eye health examination: front and back of the eye" },
    { type: "para", text: "The drops may cause blurry near vision and light sensitivity for some hours. Bringing sunglasses or a cap helps." },
    { type: "heading", text: "When to Seek Urgent Care" },
    { type: "para", text: "See an eye doctor promptly if your child has a sudden turn in one eye, a white glow in the pupil in photos, eye injury, sudden vision loss, severe eye pain or a red eye with discharge and light sensitivity." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Children seldom report vision problems themselves." },
    { type: "item", text: "Squinting, rubbing, headaches and sitting close are common signs." },
    { type: "item", text: "A full eye examination before school is recommended." },
    { type: "item", text: "Early treatment of squint and lazy eye gives the best results." },
    { type: "item", text: "Sudden changes need prompt assessment." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Myopia is one of the most common findings in school-age children. Read our [Myopia in Children guide](link:13.0) for more, or book an examination at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can a baby have an eye test?",
        a: [
          { type: "para", text: "Yes. Babies can be examined using tests that do not require them to read or speak. An eye doctor checks how the eyes follow objects, their alignment and the health of the eye. Parents should seek a check if they notice a turned eye, unusual eye movements or a white reflection in the pupil." },
        ],
      },
      {
        q: "Is a school eye screening enough?",
        a: [
          { type: "para", text: "School screenings help identify children who may need further assessment, but they are brief and may miss some problems, such as moderate long-sightedness, astigmatism or eye health issues. A comprehensive examination by an eye specialist gives a more complete picture, especially before starting school." },
        ],
      },
      {
        q: "Why are eye drops used in children's eye tests?",
        a: [
          { type: "para", text: "Children's focusing muscles are very strong and can hide the true prescription. Cycloplegic drops relax these muscles temporarily, allowing an accurate measurement. They may also widen the pupils for a clear view of the back of the eye. Effects usually wear off within a few hours to a day." },
        ],
      },
      {
        q: "Can eye problems affect my child's learning?",
        a: [
          { type: "para", text: "Uncorrected vision problems can make reading, writing and copying from the board harder and more tiring. Children may appear inattentive or lose interest. Correcting vision often makes schoolwork more comfortable, although learning difficulties can have many causes beyond vision." },
        ],
      },
      {
        q: "What is a lazy eye and when should it be treated?",
        a: [
          { type: "para", text: "A lazy eye, or amblyopia, happens when one eye does not develop normal vision during childhood, often due to a squint or a large power difference between the eyes. Treatment works best when started early, usually with glasses and sometimes patching. Early eye checks help detect it." },
        ],
      },
      ],
    },
  ];
