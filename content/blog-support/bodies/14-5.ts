import type { BlogBlock } from "@/content/blog-bodies";

// Article 14.5 body blocks — kept in a separate module so meta-only
// consumers (post lists, related picks) never bundle article text.
export const blocks: BlogBlock[] = [
    {
      type: "callout",
      text: "Quick Answer",
      blocks: [
        { type: "para", text: "If your vision is still blurry, hazy or glaring after the redness of eye flu has settled, see an eye doctor. A slit lamp examination can confirm corneal involvement. Treatment may include lubricating drops and, in some cases, carefully supervised anti-inflammatory drops. Seek urgent care if you have pain, worsening vision or a white spot on the cornea." },
      ],
    },
    { type: "para", text: "Blurred vision after eye flu often means the infection or inflammation has reached the cornea, the clear front window of the eye. In viral conjunctivitis, this commonly appears as tiny spots of inflammation called subepithelial infiltrates. They can blur vision and cause glare for weeks or months, but they usually fade with time and treatment." },
    { type: "heading", text: "Why Does Eye Flu Cause Blurred Vision?" },
    { type: "h3", text: "Normal Temporary Blur" },
    { type: "para", text: "During active eye flu, watery discharge and swelling can make vision a little blurry. This usually clears with blinking or cleaning the eye." },
    { type: "h3", text: "Corneal Inflammation (Keratitis)" },
    { type: "para", text: "Some viruses, especially adenovirus, can inflame the cornea. This may cause:" },
    { type: "item", text: "Punctate keratitis: small, scattered surface damage that causes grittiness and blur during the infection" },
    { type: "item", text: "Subepithelial infiltrates: small, round, cloudy spots just beneath the corneal surface that appear one to two weeks after the infection started" },
    { type: "para", text: "These spots are an immune reaction rather than active infection, which is why antibiotics do not clear them. They can scatter light, causing blur, glare and light sensitivity." },
    { type: "h3", text: "Other Causes to Rule Out" },
    { type: "para", text: "Blurred vision with pain and a white spot may indicate a [corneal ulcer](/blog/corneal-ulcer-keratitis-symptoms-treatment/). Blurred vision with redness around the coloured part of the eye could be uveitis. Persistent blur after conjunctivitis should always be examined to rule these out." },
    { type: "heading", text: "How Long Does It Last?" },
    { type: "para", text: "Mild punctate keratitis often settles as the infection clears. Subepithelial infiltrates can last weeks to several months and may come and go. Most people eventually regain clear vision, though the timeline varies." },
    { type: "heading", text: "How Is It Treated?" },
    { type: "h3", text: "Lubricating Eye Drops" },
    { type: "para", text: "Preservative-free artificial tears support the corneal surface and improve comfort." },
    { type: "h3", text: "Anti-Inflammatory Drops" },
    { type: "para", text: "When infiltrates significantly reduce vision, an eye doctor may prescribe low-strength steroid drops or other anti-inflammatory drops. These are tapered slowly and require eye pressure checks, because steroids can raise pressure. They should not be started without examination. See [steroid eye drops for eye flu](link:14.3)." },
    { type: "h3", text: "Sun Protection" },
    { type: "para", text: "Sunglasses can help with glare and light sensitivity outdoors." },
    { type: "h3", text: "Follow-Up" },
    { type: "para", text: "Regular reviews track improvement and adjust treatment." },
    { type: "heading", text: "When to See an Eye Doctor" },
    { type: "para", text: "Book an examination if:" },
    { type: "item", text: "Vision remains blurry after redness settles" },
    { type: "item", text: "You notice new glare or halos" },
    { type: "item", text: "Light sensitivity persists" },
    { type: "para", text: "Seek urgent care if blurred vision worsens quickly, eye pain increases or a white patch appears on the eye." },
    { type: "heading", text: "Key Takeaways" },
    { type: "item", text: "Viral eye flu can inflame the cornea and blur vision." },
    { type: "item", text: "Subepithelial infiltrates may last weeks to months." },
    { type: "item", text: "Most cases improve with time and appropriate treatment." },
    { type: "item", text: "Steroid drops should only be used under supervision." },
    { type: "item", text: "Pain or worsening vision needs urgent assessment." },
    { type: "heading", text: "Final Thoughts" },
    { type: "para", text: "Read our [Conjunctivitis guide](link:14.0) for a full overview of eye flu. If your vision has not cleared after eye flu, [Dr. Meeta Mungale](/doctors/meeta-mungale/), cornea specialist at [Mungale Eye Hospital](/contact-us/#book), can examine your cornea." },
    {
      type: "faq",
      text: "Frequently Asked Questions",
      items: [
      {
        q: "Is blurred vision after eye flu permanent?",
        a: [
          { type: "para", text: "Usually not. Corneal spots after viral conjunctivitis typically fade over weeks to months, and most people regain clear vision. In rare cases, faint marks remain without significantly affecting sight. Regular follow-up helps track healing and decide whether treatment is needed." },
        ],
      },
      {
        q: "Why did blurred vision start after my eye flu got better?",
        a: [
          { type: "para", text: "Subepithelial infiltrates often appear one to two weeks after the infection began, sometimes just as redness improves. They are an immune response in the cornea rather than a new infection. An eye examination can confirm this and rule out other causes." },
        ],
      },
      {
        q: "Can I wear contact lenses if my cornea is affected?",
        a: [
          { type: "para", text: "It is best to avoid contact lenses until your eye doctor confirms the cornea has healed. Lenses can irritate an inflamed cornea and increase the risk of complications. Use glasses during recovery and replace your lenses and case before resuming wear." },
        ],
      },
      {
        q: "Will glasses help blurred vision after conjunctivitis?",
        a: [
          { type: "para", text: "Glasses cannot correct blur caused by corneal spots, because the problem is clouding rather than focusing power. Vision usually improves as the spots fade. If blur continues long after recovery, an eye check can determine whether a change in prescription is also needed." },
        ],
      },
      {
        q: "When is blurred vision after eye flu an emergency?",
        a: [
          { type: "para", text: "Seek urgent care if blurred vision worsens rapidly, you develop moderate to severe pain, light sensitivity becomes strong or a white or grey spot appears on the cornea. These may signal a corneal ulcer or another serious condition needing immediate treatment." },
        ],
      },
      ],
    },
  ];
