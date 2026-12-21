import type { BlogBlock } from "@/content/blog-bodies";

// Article 16.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Apply a cold compress around the eye without pressing on the eyeball and keep the head raised. Get an eye examination after any significant blow, even if only the skin looks bruised, and go immediately if you notice any warning signs." },
      ],
    },
    { type: "para", text: "A black eye is bruising around the eye caused by bleeding under the skin after a blow. Most black eyes heal within one to two weeks. However, the same blow can damage the eye itself or the bones around it. Reduced vision, double vision, blood inside the eye, severe pain or trouble moving the eye are signs of serious eye trauma that needs urgent assessment." },
    { type: "heading", text: "What Is a Black Eye?" },
    { type: "para", text: "When something hits the face, small blood vessels in the soft skin around the eye break. Blood collects under the thin eyelid skin, causing swelling and a dark purple, blue or black colour. Over days, it turns green and yellow as the body absorbs it." },
    { type: "para", text: "Common causes include sports injuries, falls, accidents and fights." },
    { type: "heading", text: "What Hidden Injuries Can a Blow Cause?" },
    { type: "h3", text: "Hyphaema (Bleeding Inside the Eye)" },
    { type: "para", text: "Blood collects in the front chamber of the eye, between the cornea and the iris. It may look like a red layer at the bottom of the coloured part. It can raise eye pressure and needs prompt care." },
    { type: "h3", text: "Traumatic Iritis" },
    { type: "para", text: "Inflammation of the iris after a blow, causing pain, light sensitivity and redness around the coloured part of the eye." },
    { type: "h3", text: "Orbital Fracture" },
    { type: "para", text: "A break in the thin bones around the eye. Signs include double vision, difficulty looking up or down, numbness of the cheek or upper lip and a sunken-looking eye." },
    { type: "h3", text: "Retinal Injury" },
    { type: "para", text: "The retina can tear or detach after trauma. Warning signs include flashes, a shower of floaters or a curtain over vision." },
    { type: "h3", text: "Lens Damage" },
    { type: "para", text: "The natural lens may shift or develop a cataract after trauma, sometimes months later." },
    { type: "h3", text: "Angle Recession and Future Glaucoma" },
    { type: "para", text: "A blow can damage the eye's drainage angle, raising the risk of glaucoma years afterwards. Long-term eye pressure checks are wise after significant trauma." },
    { type: "heading", text: "Black Eye or Serious Injury? How to Tell" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Black eye alone", "Possible serious injury"],
      rows: [
        ["Vision", "Normal", "Blurred, dim or doubled"],
        ["Pain", "Aching around the eye", "Severe, or pain on moving the eye"],
        ["Inside the eye", "Looks normal", "Red layer in the coloured part, irregular pupil"],
        ["Swelling", "Eyelid and skin", "Bulging or sunken eye, cheek numbness"],
        ["What to do", "Cold compress, watch closely", "Urgent eye examination"],
      ],
    },
    { type: "heading", text: "Warning Signs That Need Urgent Care" },
    { type: "item", text: "Reduced or blurred vision" },
    { type: "item", text: "Double vision" },
    { type: "item", text: "Blood visible inside the coloured part of the eye" },
    { type: "item", text: "Severe pain or pain on eye movement" },
    { type: "item", text: "An irregular or unequal pupil" },
    { type: "item", text: "Flashes, floaters or a shadow in vision" },
    { type: "item", text: "Numbness around the cheek" },
    { type: "item", text: "Eye appearing sunken or bulging" },
    { type: "item", text: "Nausea and vomiting after the injury" },
    { type: "heading", text: "First Aid for a Black Eye" },
    { type: "item", text: "Apply a cold compress around the eye for 10 to 15 minutes at a time, several times a day for the first day or two" },
    { type: "item", text: "Do not press on the eyeball" },
    { type: "item", text: "Keep the head elevated, including while sleeping" },
    { type: "item", text: "Avoid blowing the nose forcefully if a fracture is possible" },
    { type: "item", text: "Use pain relief as advised by a doctor" },
    { type: "para", text: "For other injuries, see [corneal abrasion](link:16.3) and [safe removal of foreign bodies](link:16.2)." },
    { type: "heading", text: "Children and Black Eyes" },
    { type: "para", text: "Children may not describe vision changes clearly. After any blow to a child's eye, get a full eye examination, even if they seem fine." },
    { type: "heading", text: "Preventing Eye Trauma" },
    { type: "item", text: "Wear polycarbonate sports goggles for cricket, badminton, squash, hockey and other ball sports" },
    { type: "item", text: "Use helmets with visors for two-wheeler riding" },
    { type: "item", text: "Keep homes safe for elderly people to prevent falls" },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "A black eye is bruising that usually heals within two weeks." },
    { type: "item", text: "A blow can also cause hidden damage inside the eye." },
    { type: "item", text: "Vision change, double vision and blood in the eye need urgent care." },
    { type: "item", text: "Trauma can raise the risk of glaucoma years later." },
    { type: "item", text: "Sports goggles prevent many injuries." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For more on handling eye injuries, read our [Eye Injury First Aid guide](link:16.0). For pressure checks after past trauma, our glaucoma services led by [Dr. Sachin Mungale](/doctors/sachin-mungale/) can help." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How long does a black eye take to heal?",
        a: [
          { type: "para", text: "Most black eyes improve within one to two weeks. Swelling usually peaks within the first two days, then the colour changes from dark purple to green and yellow as the bruise fades. If swelling or pain increases, or vision changes, see a doctor promptly." },
        ],
      },
      {
        q: "Should I see an eye doctor for a black eye?",
        a: [
          { type: "para", text: "It is wise to have the eye examined after any significant blow, even if only bruising is visible. Injuries inside the eye, such as bleeding, retinal tears or raised pressure, may not be obvious. Seek urgent care if you notice vision changes, double vision or severe pain." },
        ],
      },
      {
        q: "Is it safe to put ice directly on a black eye?",
        a: [
          { type: "para", text: "Avoid placing ice directly on the skin. Wrap ice or a cold pack in a clean cloth and apply it gently around the eye, not pressing on the eyeball. Use it for 10 to 15 minutes at a time, several times a day during the first day or two." },
        ],
      },
      {
        q: "What does blood in the white of the eye after a blow mean?",
        a: [
          { type: "para", text: "Blood under the clear surface of the white of the eye, called a subconjunctival haemorrhage, often looks alarming but is usually harmless and fades in one to two weeks. Blood inside the coloured part of the eye is different and needs urgent care." },
        ],
      },
      {
        q: "Can a past eye injury cause glaucoma later?",
        a: [
          { type: "para", text: "Yes. A significant blow can damage the drainage angle of the eye, raising the risk of glaucoma, sometimes many years later. This form often causes no symptoms early. People with a history of eye trauma benefit from regular eye pressure checks." },
        ],
      },
      ],
    },
  ];
