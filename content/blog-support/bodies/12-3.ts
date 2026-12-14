import type { BlogBlock } from "@/content/blog-bodies";

// Article 12.3 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Photochromic lenses are convenient, block UV rays and reduce glare outdoors. They take time to darken and lighten, may not darken behind a car windscreen and are slightly more expensive. They are a good fit for outdoor workers, students and people who dislike switching glasses, but drivers may still want separate sunglasses." },
      ],
    },
    { type: "para", text: "Photochromic lenses are spectacle lenses that darken automatically when exposed to ultraviolet (UV) light and return to clear indoors. They combine everyday glasses and sunglasses in one pair. They suit people who move in and out of sunlight often, but they have limits, especially inside cars." },
    { type: "heading", text: "How Do Photochromic Lenses Work?" },
    { type: "para", text: "The lenses contain light-sensitive molecules. When UV light hits them, these molecules change shape and absorb more visible light, making the lens darker. When UV light fades, they return to their original form and the lens clears." },
    { type: "para", text: "Darkening typically begins within a minute outdoors. Clearing indoors takes longer, often several minutes." },
    { type: "heading", text: "What Are the Benefits of Photochromic Lenses?" },
    { type: "item", text: "One pair for indoors and outdoors: no need to carry and swap sunglasses" },
    { type: "item", text: "UV protection: helps shield the eyes from ultraviolet rays linked to cataract and [pterygium](/blog/what-causes-pterygium-sun-dust-wind/)" },
    { type: "item", text: "Reduced glare: more comfortable in bright Gujarat sunlight" },
    { type: "item", text: "Available in many prescriptions: single vision, bifocal and progressive" },
    { type: "heading", text: "What Are the Drawbacks of Photochromic Lenses?" },
    { type: "h3", text: "Limited Darkening in Cars" },
    { type: "para", text: "Most car windscreens block much of the UV light that triggers the lenses, so they may stay fairly light while driving. Some newer designs respond to visible light as well, but many drivers still prefer dedicated prescription sunglasses." },
    { type: "h3", text: "Transition Time" },
    { type: "para", text: "Walking from bright sunlight into a dim room, the lenses stay darker for a few minutes. This can be inconvenient, for example entering a shop or a classroom." },
    { type: "h3", text: "Temperature Effects" },
    { type: "para", text: "Photochromic lenses often darken less in very hot weather and more in cold weather. In peak Vadodara summer, they may not get as dark as expected." },
    { type: "h3", text: "Cost" },
    { type: "para", text: "They cost more than clear lenses, though usually less than buying a separate pair of prescription sunglasses." },
    { type: "heading", text: "Who Should Consider Photochromic Lenses?" },
    { type: "item", text: "People who spend time outdoors for work or commuting on two-wheelers" },
    { type: "item", text: "Students moving between classrooms and open campuses" },
    { type: "item", text: "Anyone who finds swapping glasses inconvenient" },
    { type: "item", text: "People sensitive to bright light, after an eye check confirms the cause" },
    { type: "heading", text: "Who Might Prefer Something Else?" },
    { type: "item", text: "Drivers who need strong tint in the car" },
    { type: "item", text: "People who need fully clear lenses quickly, such as those moving between bright and dark workspaces" },
    { type: "item", text: "Those wanting polarised lenses for water or snow glare" },
    { type: "heading", text: "A Note on Light Sensitivity" },
    { type: "para", text: "Sudden or new sensitivity to light is not always a lens issue. It can be a sign of corneal inflammation, infection or other eye conditions, especially if paired with pain or redness. Get your eyes examined if light sensitivity is new or worsening." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Photochromic lenses darken in UV light and clear indoors." },
    { type: "item", text: "They offer convenience and UV protection." },
    { type: "item", text: "They may not darken much inside cars." },
    { type: "item", text: "Transition speed and heat affect performance." },
    { type: "item", text: "New light sensitivity deserves an eye examination." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full view of lens materials, designs and coatings, see our [Spectacle Lenses guide](link:12.0), or ask our optical team at [Mungale Eye Hospital](/contact-us/#book)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Do photochromic lenses work inside a car?",
        a: [
          { type: "para", text: "Many photochromic lenses darken only a little inside a car because windscreens block most UV light. Some newer versions react to visible light and darken somewhat more behind glass. If you drive often in bright conditions, a separate pair of prescription sunglasses may be more comfortable." },
        ],
      },
      {
        q: "How long do photochromic lenses take to clear indoors?",
        a: [
          { type: "para", text: "Most lenses begin clearing as soon as you move indoors, but returning fully to clear can take several minutes. Speed varies by brand, lens age and temperature. Newer designs tend to switch faster than older ones. If speed matters to you, ask your optician about faster-reacting options." },
        ],
      },
      {
        q: "Do photochromic lenses protect against UV?",
        a: [
          { type: "para", text: "Yes. Photochromic lenses block UV radiation whether they are clear or dark. This protection is valuable for long-term eye health, as UV exposure is linked to conditions such as cataract and pterygium. Combining them with a wide-brimmed hat adds further protection outdoors." },
        ],
      },
      {
        q: "Do photochromic lenses wear out?",
        a: [
          { type: "para", text: "Over time, typically after a few years, photochromic lenses may darken less or clear more slowly. Many people replace their glasses before this becomes noticeable because their prescription changes. If you see your lenses reacting less than they used to, it may be time for new lenses." },
        ],
      },
      {
        q: "Can photochromic lenses be used with progressive glasses?",
        a: [
          { type: "para", text: "Yes. Photochromic technology is available in most lens designs, including progressive, bifocal and high-index lenses. This lets people over 40 enjoy clear vision at all distances with automatic tint outdoors, all in one pair of glasses." },
        ],
      },
      ],
    },
  ];
