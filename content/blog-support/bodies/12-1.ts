import type { BlogBlock } from "@/content/blog-bodies";

// Article 12.1 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "If you use a computer, drive and read regularly, progressive lenses usually give more natural all-day vision. If your main needs are distance and close reading, or you have struggled with progressives before, bifocals remain a reliable choice." },
      ],
    },
    { type: "para", text: "Progressive lenses give clear vision at distance, middle and near ranges with no visible line. Bifocal lenses have two zones, one for distance and one for reading, separated by a line. Progressives suit people who move between several distances through the day. Bifocals suit people who want a simple, quick-to-adapt option." },
    { type: "heading", text: "Progressive vs Bifocal at a Glance" },
    {
      type: "table",
      text: "",
      head: ["Feature", "Bifocal", "Progressive"],
      rows: [
        ["Zones", "Distance and near", "Distance, intermediate and near"],
        ["Visible line", "Yes", "No"],
        ["Computer screen clarity", "Often limited", "Clear through the middle zone"],
        ["Adaptation", "Usually quick", "One to two weeks for most people"],
        ["Edge blur", "Minimal", "Some blur at the sides"],
        ["Fitting precision needed", "Moderate", "High (fitting height is essential)"],
        ["Cost", "Lower", "Higher"],
      ],
    },
    { type: "heading", text: "Why Do People Need These Lenses After 40?" },
    { type: "para", text: "Around the early to mid-40s, the natural lens inside the eye gradually loses flexibility. This condition, called presbyopia, makes it harder to focus on close objects like phone text or medicine labels. It happens to almost everyone and is not a disease. You may notice you hold things further away or need more light to read." },
    { type: "para", text: "If you already wear glasses for distance, you now need a second power for near. Bifocals and progressives combine both in one pair." },
    { type: "heading", text: "How Do Bifocal Lenses Work?" },
    { type: "para", text: "A bifocal has a distance prescription in the main lens and a small reading segment set into the lower part. You look straight ahead for distance and drop your eyes to read." },
    { type: "h3", text: "Advantages" },
    { type: "item", text: "Wide, clear reading zone" },
    { type: "item", text: "Easy to adapt to" },
    { type: "item", text: "Usually lower cost" },
    { type: "h3", text: "Limitations" },
    { type: "item", text: "Visible line that some people dislike" },
    { type: "item", text: "No dedicated middle zone, so computer screens and car dashboards may look blurred" },
    { type: "item", text: "A sudden \"image jump\" when your eyes cross the line" },
    { type: "heading", text: "How Do Progressive Lenses Work?" },
    { type: "para", text: "A progressive lens changes power smoothly from top to bottom. A narrow corridor runs down the middle, with distance at the top, intermediate in the middle and near at the bottom." },
    { type: "h3", text: "Advantages" },
    { type: "item", text: "Clear vision at all distances" },
    { type: "item", text: "No visible line, so they look like single vision glasses" },
    { type: "item", text: "More natural transition when looking from road to dashboard or from screen to papers" },
    { type: "h3", text: "Limitations" },
    { type: "item", text: "Some blur at the edges, which means turning your head more" },
    { type: "item", text: "Adaptation period of one to two weeks" },
    { type: "item", text: "Higher cost, especially for premium designs" },
    { type: "item", text: "Accurate fitting height is essential" },
    { type: "heading", text: "Which Should You Choose?" },
    { type: "para", text: "Think about your daily routine." },
    { type: "para", text: "Progressives may suit you if you work on a computer, drive often or want glasses that look like regular single vision lenses." },
    { type: "para", text: "Bifocals may suit you if you mainly need distance and reading vision, have balance concerns or have previously found progressives uncomfortable." },
    { type: "para", text: "Some people use progressives as their main pair plus a dedicated computer or reading pair for long desk sessions." },
    { type: "heading", text: "Tips for Adapting to Progressive Lenses" },
    { type: "item", text: "Wear them consistently from morning to night for the first week" },
    { type: "item", text: "Point your nose at what you want to see, rather than moving only your eyes" },
    { type: "item", text: "Take care on stairs at first, looking through the top of the lens" },
    { type: "item", text: "Return for a fitting check if you still struggle after two weeks" },
    { type: "heading", text: "When Is It More Than Presbyopia?" },
    { type: "para", text: "If near and distance vision both become blurry, or vision changes quickly, it may not be presbyopia alone. Cataract, [glaucoma](/blog/glaucoma-symptoms-causes-treatment/) and diabetic eye disease become more common after 40. Our guide to [eye tests after 40](/blog/eye-tests-after-40-oct-eye-pressure-retina/) explains what a full check should include." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Presbyopia affects near focus from around the mid-40s." },
    { type: "item", text: "Bifocals offer two zones and are easy to adapt to." },
    { type: "item", text: "Progressives cover distance, middle and near without a line." },
    { type: "item", text: "Your daily tasks should guide the choice." },
    { type: "item", text: "A full eye examination after 40 checks for more than just power." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "To learn more about lens designs, materials and coatings, read our [Spectacle Lenses guide](link:12.0). Our team at [Mungale Eye Hospital](/contact-us/#book) can recommend the right lens after examining your eyes." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "How long does it take to get used to progressive lenses?",
        a: [
          { type: "para", text: "Most people adapt within one to two weeks of consistent wear. Some feel comfortable within days. If you still feel dizzy, have headaches or struggle to find clear zones after two weeks, the fitting height or frame position may need adjusting, so return to your optician for a check." },
        ],
      },
      {
        q: "Can I use progressive lenses for computer work?",
        a: [
          { type: "para", text: "Yes, the middle zone is designed for intermediate distances. However, it is narrower than a dedicated office lens, so people who spend many hours at a computer sometimes prefer a separate computer pair. Positioning your screen slightly below eye level also makes progressives more comfortable for desk work." },
        ],
      },
      {
        q: "Are bifocals outdated?",
        a: [
          { type: "para", text: "Not at all. Bifocals remain useful for people who mainly need distance and reading vision, who find progressives hard to adapt to or who want a lower-cost option. Modern bifocals are lighter and come with the same coatings as other lenses. The best lens is the one that suits your daily needs." },
        ],
      },
      {
        q: "Can I just use readymade reading glasses instead?",
        a: [
          { type: "para", text: "Readymade readers can work for people who have no distance prescription and equal power in both eyes. They do not correct astigmatism or differences between eyes, and you must take them off to see far. An eye check helps decide whether they are enough or a prescription lens would be more comfortable." },
        ],
      },
      {
        q: "Will my reading power keep increasing?",
        a: [
          { type: "para", text: "Near power usually increases gradually between the early 40s and around 60, then tends to stabilise. You may need updated lenses every couple of years during this period. Regular eye checks also allow early detection of age-related conditions such as cataract and glaucoma." },
        ],
      },
      ],
    },
  ];
