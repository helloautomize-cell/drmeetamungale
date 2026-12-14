import type { BlogBlock } from "@/content/blog-bodies";

// Article 11.2 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "Astigmatism happens when the cornea or the natural lens inside the eye is unevenly curved. Toric lenses match that uneven focus with matching powers and use stabilising features so they do not rotate with each blink. They are available as daily, two-weekly and monthly soft lenses, and as rigid gas permeable lenses." },
      ],
    },
    { type: "para", text: "Toric contact lenses are specially shaped lenses that correct astigmatism. Unlike ordinary spherical lenses, they have different powers along different directions and are designed to stay in a fixed position on the eye. If you have astigmatism and regular lenses leave your vision slightly blurry or shadowed, a toric lens may be the answer." },
    { type: "heading", text: "What Is Astigmatism?" },
    { type: "para", text: "A normal cornea is curved evenly in all directions, like the surface of a football. In astigmatism, it is steeper in one direction, more like the back of a spoon. Light entering the eye focuses at two points instead of one, causing blurred or stretched vision at all distances." },
    { type: "para", text: "Common signs include squinting, eye strain, headaches after reading, and difficulty with night driving, where lights look streaky. Mild astigmatism is very common and often occurs together with short- or long-sightedness." },
    { type: "heading", text: "How Do Toric Lenses Stay in Place?" },
    { type: "para", text: "A spherical lens can rotate freely because its power is the same everywhere. A toric lens cannot, because its correction only works when aligned with the axis of your astigmatism." },
    { type: "para", text: "Manufacturers use different designs to keep it steady:" },
    { type: "item", text: "Prism ballast: the lens is slightly heavier at the bottom so gravity and blinking settle it in place." },
    { type: "item", text: "Dynamic or accelerated stabilisation: thinner and thicker zones work with eyelid pressure to hold the lens." },
    { type: "para", text: "During a fitting, your doctor looks for small guide marks on the lens and checks whether it settles at the right angle. If it settles slightly off, the prescription can be adjusted." },
    { type: "heading", text: "Who Needs Toric Lenses?" },
    { type: "para", text: "You may benefit from toric lenses if:" },
    { type: "item", text: "Your glasses prescription includes a \"cylinder\" (CYL) value with an axis, which is how astigmatism is written" },
    { type: "item", text: "Spherical lenses leave your vision fluctuating or shadowed" },
    { type: "item", text: "You have moderate astigmatism and want clear vision without glasses" },
    { type: "para", text: "Very small amounts of astigmatism are sometimes managed comfortably with spherical lenses. Higher amounts usually need toric correction." },
    { type: "h3", text: "When Toric Soft Lenses Are Not Enough" },
    { type: "para", text: "If astigmatism is irregular, as in [keratoconus](/blog/keratoconus-symptoms-causes-diagnosis-treatment/) or after corneal scarring, soft toric lenses may not give sharp vision. Rigid gas permeable or [scleral lenses](/blog/scleral-lenses-keratoconus/) create a new smooth surface over the cornea and often perform better. [Corneal topography](/answers/corneal-topography-tomography-test/) helps tell regular from irregular astigmatism." },
    { type: "heading", text: "What to Expect From a Toric Lens Fitting" },
    { type: "para", text: "A toric fitting takes a little longer than a standard one. Your doctor measures the corneal curve, places a trial lens and lets it settle for several minutes. Vision is checked after blinking and looking in different directions." },
    { type: "para", text: "Clear vision that briefly blurs after a blink and then sharpens usually means the lens is rotating slightly. This is often fixable with a different brand or axis." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Toric lenses correct astigmatism by holding a fixed orientation on the eye." },
    { type: "item", text: "They come in daily, monthly and rigid versions." },
    { type: "item", text: "A careful fit is needed to check rotation and stability." },
    { type: "item", text: "Irregular astigmatism may need RGP or scleral lenses instead." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Toric lenses are one of several options in our [Contact Lenses Guide](link:11.0). To find out if they suit your eyes, book an assessment at [Mungale Eye Hospital](/contact-us/#book), Vadodara." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Are toric lenses uncomfortable?",
        a: [
          { type: "para", text: "Most soft toric lenses feel similar to regular soft lenses once settled. Some people notice the slightly thicker stabilising zone at first, but this usually fades within days. If a toric lens feels consistently uncomfortable, the fit or material may need changing, so it is worth returning for a review." },
        ],
      },
      {
        q: "Why does my vision blur when I blink with toric lenses?",
        a: [
          { type: "para", text: "Brief blurring after a blink often means the lens rotates slightly before settling back into position. Frequent or prolonged blur suggests the lens is not stabilising well. Your eye doctor can check the lens marks and may switch to a different design or adjust the axis." },
        ],
      },
      {
        q: "Can I get toric lenses as daily disposables?",
        a: [
          { type: "para", text: "Yes. Many manufacturers offer toric daily disposables, though the range of powers and axes can be narrower than monthly lenses. Very high or unusual astigmatism prescriptions may only be available in monthly or custom-made lenses. Your fitter will check what is available for your prescription." },
        ],
      },
      {
        q: "Are toric lenses more expensive?",
        a: [
          { type: "para", text: "Toric lenses usually cost more than spherical lenses of the same type because of their more complex design and wider range of parameters. The fitting may also take more time. Many people find the clearer, steadier vision worth the difference, especially for driving and screen work." },
        ],
      },
      {
        q: "Can astigmatism get worse over time?",
        a: [
          { type: "para", text: "Regular astigmatism often stays fairly stable in adults. Astigmatism that keeps increasing, especially in teenagers and young adults, can be a sign of keratoconus and should be checked with corneal topography. Early detection allows treatments such as corneal cross-linking to be considered." },
        ],
      },
      ],
    },
  ];
