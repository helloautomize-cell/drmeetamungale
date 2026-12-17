import type { BlogBlock } from "@/content/blog-bodies";

// Article 14.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Stay home while your eyes are red, watering and discharging, wash your hands often, do not share towels or eye drops and avoid touching your eyes. Your eye doctor can tell you when it is reasonable to return to school or work based on the type and stage of infection." },
      ],
    },
    { type: "para", text: "Viral eye flu can remain contagious for up to about two weeks from when symptoms start, and it is usually most contagious while the eye is red and watering. Bacterial conjunctivitis is generally contagious until antibiotic treatment has been used for a day or two, or until symptoms settle. Allergic conjunctivitis is not contagious at all." },
    { type: "heading", text: "How Does Eye Flu Spread?" },
    { type: "para", text: "Eye flu spreads through contact with tears and discharge. The most common routes are:" },
    { type: "item", text: "Touching your eye, then touching door handles, phones or other people" },
    { type: "item", text: "Sharing towels, pillowcases, handkerchiefs or makeup" },
    { type: "item", text: "Using the same eye drop bottle as an infected person" },
    { type: "item", text: "Close contact in classrooms, hostels, offices and households" },
    { type: "para", text: "It does not spread by simply looking at someone with red eyes." },
    { type: "heading", text: "How Long Does Each Type of Conjunctivitis Stay Contagious?" },
    { type: "h3", text: "Viral Conjunctivitis" },
    { type: "para", text: "Adenovirus, the most common cause, can be passed on before symptoms are obvious and for about 10 to 14 days after. The virus can survive on surfaces for some time, which is why outbreaks spread through schools and housing societies. See also [eye flu in the monsoon](link:14.4)." },
    { type: "h3", text: "Bacterial Conjunctivitis" },
    { type: "para", text: "Usually contagious while discharge is present. With appropriate antibiotic drops, spread risk usually drops after the first day or two of treatment." },
    { type: "h3", text: "Allergic Conjunctivitis" },
    { type: "para", text: "Not contagious. Children and adults can continue normal activities, though itching may be uncomfortable." },
    { type: "heading", text: "When Can You Return to School or Work?" },
    { type: "para", text: "There is no single rule for everyone. In general, it is sensible to stay home while:" },
    { type: "item", text: "The eye is red and watering heavily" },
    { type: "item", text: "There is ongoing discharge" },
    { type: "item", text: "You need to frequently touch or wipe your eyes" },
    { type: "para", text: "Many schools ask children to stay home until discharge has stopped. Your eye doctor can give specific advice." },
    { type: "heading", text: "Precautions at Home" },
    { type: "item", text: "Wash hands with soap and water before and after touching the eyes or applying drops" },
    { type: "item", text: "Use a separate towel, face cloth and pillowcase, and wash them daily in hot water" },
    { type: "item", text: "Avoid sharing eye drops, makeup, glasses or sunglasses" },
    { type: "item", text: "Clean high-touch surfaces such as switches, remotes and phones" },
    { type: "item", text: "Throw away tissues straight after use" },
    { type: "heading", text: "Precautions at School and Office" },
    { type: "item", text: "Avoid touching your eyes and face" },
    { type: "item", text: "Do not share stationery, keyboards or phones where possible" },
    { type: "item", text: "Use hand sanitiser when soap is not available" },
    { type: "item", text: "Inform the school or workplace if there is an outbreak" },
    { type: "heading", text: "Contact Lens Wearers" },
    { type: "para", text: "Stop wearing contact lenses until the infection has fully cleared and your eye doctor confirms it is safe. Throw away the lenses and case used during the infection to avoid reinfection." },
    { type: "heading", text: "When to Seek Medical Care" },
    { type: "para", text: "See an eye doctor if you have eye pain, blurred vision that does not clear with blinking, light sensitivity, symptoms in a newborn or symptoms lasting more than a week. These may indicate corneal involvement or another condition." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Viral eye flu can be contagious for up to around two weeks." },
    { type: "item", text: "Bacterial conjunctivitis spread drops once treatment starts working." },
    { type: "item", text: "Allergic conjunctivitis is not contagious." },
    { type: "item", text: "Handwashing and not sharing items prevent most spread." },
    { type: "item", text: "Pain or blurred vision needs prompt assessment." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "To understand types and treatment, read our [Conjunctivitis guide](link:14.0). If you need an examination, [Mungale Eye Hospital](/contact-us/#book) in Kothi, Vadodara, can help." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Can I catch eye flu from someone's tears?",
        a: [
          { type: "para", text: "Yes. Tears and discharge from an infected eye can carry the virus or bacteria. Touching them, or surfaces they have contaminated, and then touching your own eyes can spread the infection. Regular handwashing and avoiding shared towels reduce this risk considerably." },
        ],
      },
      {
        q: "Should the whole family use separate towels during eye flu?",
        a: [
          { type: "para", text: "Yes. The infected person should use their own towel, face cloth and pillowcase, washed daily. Other family members should avoid sharing these items. This simple step is one of the most effective ways to stop eye flu spreading through a household." },
        ],
      },
      {
        q: "Can I get eye flu again after recovering?",
        a: [
          { type: "para", text: "Yes. Having viral conjunctivitis once does not give lasting protection against all strains. You can catch it again from a different virus or strain. Good hand hygiene and avoiding contact with infected people during outbreaks remain the best protection." },
        ],
      },
      {
        q: "Is it safe to go to the swimming pool with eye flu?",
        a: [
          { type: "para", text: "It is best to avoid swimming pools while you have conjunctivitis. You may spread the infection to others, and chlorine can irritate already inflamed eyes. Wait until symptoms have fully settled before swimming again." },
        ],
      },
      {
        q: "Do sunglasses stop eye flu from spreading?",
        a: [
          { type: "para", text: "Sunglasses do not stop the spread of infection. They may ease light sensitivity and act as a reminder not to touch your eyes. Handwashing, not sharing personal items and avoiding close contact while contagious are what actually prevent spread." },
        ],
      },
      ],
    },
    { type: "heading", text: "Sources and further reading" },
    { type: "item", text: "[CDC: How to prevent pink eye](https://www.cdc.gov/conjunctivitis/prevention/index.html)" },
  ];
