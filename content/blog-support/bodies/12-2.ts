import type { BlogBlock } from "@/content/blog-bodies";

// Article 12.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Blue cut lenses are not harmful and may make screen use feel slightly more comfortable for some people. They are not a treatment for eye strain, dry eye or headaches, and they are not necessary to protect healthy eyes from screens. Breaks, good lighting, correct glasses and blinking help more." },
      ],
    },
    { type: "para", text: "Blue cut lenses filter part of the blue-violet light given off by screens and sunlight. Some people find them more comfortable for screen work, but current scientific evidence does not show that they prevent eye disease or damage from digital devices. Most screen-related discomfort comes from reduced blinking and dry eyes rather than blue light itself." },
    { type: "heading", text: "What Is Blue Light?" },
    { type: "para", text: "Blue light is part of the visible light spectrum. The sun is by far the largest source. Phones, tablets, laptops and LED lighting also emit blue light, but in much smaller amounts than daylight." },
    { type: "para", text: "Concern about blue light grew because laboratory studies showed that intense blue light can damage retinal cells. However, these experiments used light far stronger than any screen produces. A 2023 Cochrane systematic review of clinical trials found no clear short-term benefit of blue-light filtering lenses for eye strain, and could not show a benefit for sleep or retinal health. Long-term evidence is limited." },
    { type: "heading", text: "What Do Blue Cut Lenses Actually Do?" },
    { type: "para", text: "These lenses use a coating or material that reflects or absorbs a portion of blue-violet light. You may notice a faint blue or purple reflection on the lens surface, and some lenses give a slight yellow tint." },
    { type: "para", text: "Possible benefits:" },
    { type: "item", text: "Some users report reduced glare and slightly more comfortable screen use" },
    { type: "item", text: "Some people like them as part of an evening wind-down routine, although trials have not shown a clear effect on sleep" },
    { type: "para", text: "What they do not do:" },
    { type: "item", text: "Prevent macular degeneration or retinal damage from screens" },
    { type: "item", text: "Cure digital eye strain" },
    { type: "item", text: "Replace a correct prescription" },
    { type: "heading", text: "Why Do Your Eyes Feel Tired After Screen Use?" },
    { type: "para", text: "Digital eye strain, also called computer vision syndrome, comes from several factors working together:" },
    { type: "item", text: "Reduced blinking: we blink much less while concentrating on screens, so tears evaporate and eyes dry out" },
    { type: "item", text: "Uncorrected vision: small, uncorrected prescriptions make the focusing muscles work harder" },
    { type: "item", text: "Screen distance and position: screens too close or too high strain both eyes and neck" },
    { type: "item", text: "Glare and lighting: bright windows or overhead lights behind the screen increase effort" },
    { type: "para", text: "Our article on [screen time and dry eyes](/blog/screen-time-dry-eyes-20-20-20-rule/) covers this in more detail." },
    { type: "heading", text: "What Actually Helps Tired Eyes?" },
    { type: "item", text: "Follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds" },
    { type: "item", text: "Blink fully and often, and use lubricating drops if advised" },
    { type: "item", text: "Keep your screen about an arm's length away and slightly below eye level" },
    { type: "item", text: "Reduce glare with anti-reflective coating and better room lighting" },
    { type: "item", text: "Have your eyes tested to correct small prescriptions" },
    { type: "item", text: "Use night mode on devices in the evening if sleep is a concern" },
    { type: "heading", text: "Should You Buy Blue Cut Lenses?" },
    { type: "para", text: "If you like the comfort they give and the cost difference is small, there is no harm in choosing them. Just keep expectations realistic. If your eyes stay dry, red, gritty or tired, a [dry eye evaluation](/answers/dry-eye-evaluation-idra-test/) will help more than any coating." },
    { type: "para", text: "See an eye doctor promptly if you have eye pain, sudden blurred vision or persistent headaches with vision changes." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Blue cut lenses filter some blue light but do not prevent eye disease." },
    { type: "item", text: "Screen discomfort is mostly linked to dry eye and focusing effort." },
    { type: "item", text: "Breaks, blinking and the right prescription help most." },
    { type: "item", text: "Anti-reflective coating reduces glare for everyone." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full overview of lens types and coatings, read our [Spectacle Lenses guide](link:12.0), or book an eye examination at [Mungale Eye Hospital](/contact-us/#book)." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Are blue cut lenses necessary for children using screens?",
        a: [
          { type: "para", text: "They are not considered necessary for protecting children's eyes. More important are screen time limits, regular breaks, outdoor play and a correct prescription. Outdoor time is also linked to slower myopia development in children. If a child complains of tired eyes, an eye examination is the best first step." },
        ],
      },
      {
        q: "Can blue light from my phone damage my retina?",
        a: [
          { type: "para", text: "Screens emit far less blue light than sunlight, and current evidence does not show that normal screen use damages the retina. Laboratory studies showing damage used very intense light. Protecting your eyes from strong sunlight with UV-blocking sunglasses is more relevant to long-term eye health." },
        ],
      },
      {
        q: "Will blue cut lenses help my headaches?",
        a: [
          { type: "para", text: "Headaches during screen use are more often linked to uncorrected vision, poor posture, glare or dry eyes. Blue cut lenses alone are unlikely to resolve them. An eye test can check whether a prescription or focusing issue is involved. Frequent or severe headaches with vision changes should always be assessed." },
        ],
      },
      {
        q: "Do blue cut lenses change colour perception?",
        a: [
          { type: "para", text: "Some blue cut lenses give a faint yellow tint or a slight warm shift in colours, which most people stop noticing after a while. People who do colour-critical work, such as design or photography, may prefer clearer lenses. Ask your optician to show sample lenses before deciding." },
        ],
      },
      {
        q: "Can blue light glasses improve sleep?",
        a: [
          { type: "para", text: "Bright light in the evening, including blue light, can affect the body's sleep rhythm. Trials of blue-light filtering lenses have not shown a clear sleep benefit, so night modes and less screen time before bed are the more reliable steps. Good sleep habits matter more than any single lens feature." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[Cochrane review: Blue-light filtering spectacle lenses (Singh et al., 2023)](https://pubmed.ncbi.nlm.nih.gov/37593770/)" },
    { type: "item", text: "[AAO: Should you be worried about blue light?](https://www.aao.org/eye-health/tips-prevention/should-you-be-worried-about-blue-light)" },
  ];
