import type { BlogBlock } from "@/content/blog-bodies";

// Article 14.4 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Monsoon eye flu is usually viral conjunctivitis. It spreads through hands, shared towels and close contact. Wash hands often, avoid touching your eyes, keep personal items separate and see an eye doctor if you have pain, blurred vision or symptoms that do not improve within a week." },
      ],
    },
    { type: "para", text: "Eye flu cases rise during the monsoon because humidity, crowded indoor spaces and waterlogging help viruses and bacteria survive and spread. In Vadodara and across Gujarat, eye doctors commonly see more conjunctivitis during the rainy months, often spreading through schools, offices and housing societies. Most cases are mild, and simple hygiene steps prevent much of the spread." },
    { type: "heading", text: "Why Does Eye Flu Spread More in the Monsoon?" },
    { type: "h3", text: "Humidity Helps Germs Survive" },
    { type: "para", text: "Warm, damp conditions allow viruses and bacteria to survive longer on surfaces like door handles, desks and phones." },
    { type: "h3", text: "More Time Indoors" },
    { type: "para", text: "Rain keeps people indoors in classrooms, offices, buses and homes. Close contact makes spread easier." },
    { type: "h3", text: "Waterlogging and Contaminated Water" },
    { type: "para", text: "Flood water and dirty puddles can carry germs. Splashes to the face, or rubbing eyes with unwashed hands, can introduce infection." },
    { type: "h3", text: "Allergies and Irritation" },
    { type: "para", text: "Mould and damp conditions can trigger allergic conjunctivitis, which causes itching. Rubbing itchy eyes increases the chance of infection." },
    { type: "heading", text: "Common Symptoms of Monsoon Eye Flu" },
    { type: "item", text: "Red or pink eyes" },
    { type: "item", text: "Watering and a gritty or burning sensation" },
    { type: "item", text: "Sticky discharge, especially on waking" },
    { type: "item", text: "Swollen eyelids" },
    { type: "item", text: "Mild light sensitivity" },
    { type: "para", text: "Symptoms often start in one eye and spread to the other." },
    { type: "heading", text: "How to Protect Your Family" },
    { type: "item", text: "Wash hands with soap regularly, especially after travel and before eating" },
    { type: "item", text: "Avoid touching or rubbing eyes" },
    { type: "item", text: "Keep separate towels, handkerchiefs and pillowcases for each family member" },
    { type: "item", text: "Do not share eye drops, kajal, eyeliner or glasses" },
    { type: "item", text: "Dry your face with a clean towel after getting wet in the rain" },
    { type: "item", text: "Clean shared surfaces at home and work" },
    { type: "item", text: "Keep children with eye flu home from school until advised otherwise (see [how long eye flu is contagious](link:14.2))" },
    { type: "heading", text: "Contact Lens Wearers in the Monsoon" },
    { type: "para", text: "Rain and flood water carry organisms that can cause serious corneal infections, including Acanthamoeba. Never let rain or tap water touch your lenses or case. If you wear lenses outdoors in heavy rain, consider glasses instead on those days. Read more in our guide to [contact lenses and corneal ulcer risk](/blog/contact-lenses-corneal-ulcer-risk/)." },
    { type: "heading", text: "Home Care for Mild Eye Flu" },
    { type: "item", text: "Cold compresses on closed eyes" },
    { type: "item", text: "Preservative-free lubricating drops" },
    { type: "item", text: "Gentle cleaning of discharge with clean, damp cotton" },
    { type: "item", text: "Rest and avoid screens if eyes feel strained" },
    { type: "para", text: "Avoid home remedies like rose water, breast milk or herbal drops, which can irritate or contaminate the eye. Do not use leftover or steroid eye drops without a doctor's advice." },
    { type: "heading", text: "When Should You See an Eye Doctor?" },
    { type: "para", text: "See an eye doctor promptly if you notice:" },
    { type: "item", text: "Eye pain" },
    { type: "item", text: "Blurred vision that does not clear with blinking" },
    { type: "item", text: "Strong sensitivity to light" },
    { type: "item", text: "Thick discharge that keeps returning" },
    { type: "item", text: "Symptoms in a newborn or a contact lens wearer" },
    { type: "item", text: "No improvement after a week" },
    { type: "para", text: "These may mean the cornea is involved or a different condition is present." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Monsoon humidity and crowding drive eye flu outbreaks." },
    { type: "item", text: "Most cases are viral and settle within one to three weeks." },
    { type: "item", text: "Handwashing and not sharing personal items are the best protection." },
    { type: "item", text: "Contact lens wearers must keep rain and water away from lenses." },
    { type: "item", text: "Pain or blurred vision needs prompt assessment." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "For a full overview of conjunctivitis types and treatment, read our [Conjunctivitis guide](link:14.0). [Mungale Eye Hospital](/contact-us/#book) in Kothi, Vadodara, can assess eye flu." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Why does eye flu spread so quickly in schools during the monsoon?",
        a: [
          { type: "para", text: "Children are in close contact, touch shared surfaces often and tend to rub their eyes. Humid weather helps germs survive on desks, books and doorknobs. When one child has eye flu, it can spread quickly through a class. Keeping unwell children home and encouraging handwashing reduce outbreaks." },
        ],
      },
      {
        q: "Can rain water cause eye infections?",
        a: [
          { type: "para", text: "Rain water itself is usually not the main cause, but it can carry dirt and germs, especially when it collects on roads and in puddles. Splashes to the face and rubbing eyes with wet, unwashed hands can introduce infection. Contact lens wearers face a higher risk and should keep lenses away from water." },
        ],
      },
      {
        q: "Is it safe to use kajal during eye flu season?",
        a: [
          { type: "para", text: "Kajal and eye makeup can carry germs, especially if shared or used during an infection. It is best to avoid applying them to inflamed eyes. Throw away any eye makeup used during an infection and do not share it with others, particularly children." },
        ],
      },
      {
        q: "How long does monsoon eye flu last?",
        a: [
          { type: "para", text: "Most viral eye flu settles within one to three weeks. Redness usually improves first, while mild grittiness may last a little longer. If symptoms worsen, vision becomes blurry or there is eye pain, see an eye doctor rather than waiting for it to pass." },
        ],
      },
      {
        q: "Should I see a doctor for every case of eye flu?",
        a: [
          { type: "para", text: "Mild cases with clear vision often improve with home care and hygiene. An eye examination is recommended if symptoms are severe, involve pain or blurred vision, affect a baby or contact lens wearer, or last longer than a week. When in doubt, a quick check provides reassurance." },
        ],
      },
      ],
    },
  ];
