import { Reveal } from "@/components/ui/motion";
import { EyeExplainer, type EyeChapter } from "@/components/sections/EyeExplainer";
import { BlinkCounter } from "@/components/ui/BlinkCounter";
import { siteConfig } from "@/content/site";
import { waHref } from "@/lib/contact-links";

// ─── Our specialties — "Inside your eye".
// A dark rounded panel that follows light through the eye, front to back.
// Each chapter is one part of the eye, the problems that affect it, and
// the care Mungale Eye Hospital offers for it.

const ask = (topic: string) => ({
  label: "Ask about this on WhatsApp",
  href: waHref(siteConfig.whatsapp, "Hello, I would like to ask about " + topic + "."),
});

const CHAPTERS: EyeChapter[] = [
  {
    part: "cornea",
    name: "Cornea",
    eyebrow: "The cornea",
    title: "The clear",
    accent: "window",
    titleEnd: " at the front.",
    body: "The cornea is the clear dome over the coloured part of your eye. It lets light in and does about two thirds of the focusing. Infection, injury, dry eye or keratoconus can cloud it or change its shape. Dr. Meeta Mungale, a fellowship-trained cornea surgeon, treats these with drops, special lenses, cross-linking or corneal transplant.",
    links: [
      { label: "Cornea evaluation", href: "/treatments/cornea-evaluation/" },
      { label: "Corneal treatments", href: "/treatments/corneal-treatments/" },
    ],
    ask: ask("cornea care"),
  },
  {
    part: "lens",
    name: "Lens",
    eyebrow: "The lens",
    title: "When the lens turns",
    accent: "cloudy",
    titleEnd: ".",
    body: "Behind the pupil sits a clear lens that fine-tunes your focus. With age it slowly clouds over. That is a cataract, and the world starts to look faded, glary or blurred. Cataract surgery replaces the cloudy lens with a clear artificial one, chosen for your eyes and the way you live.",
    links: [{ label: "Cataract surgery", href: "/treatments/cataract-surgery/" }],
    ask: ask("cataract surgery"),
  },
  {
    part: "focus",
    name: "Focus",
    eyebrow: "Focus",
    title: "Bringing the world into",
    accent: "focus",
    titleEnd: ".",
    body: "For sharp sight, light has to meet exactly on the retina. When the eye is a little too long, too short or unevenly curved, it meets in the wrong place: myopia, hyperopia or astigmatism. Glasses, contact lenses or laser vision correction move the focus back to where it belongs.",
    links: [
      { label: "Optical & contact lenses", href: "/treatments/optical-contact-lenses/" },
      { label: "LASIK & laser vision", href: "/treatments/lasik-laser-vision-correction/" },
    ],
    ask: ask("glasses, contact lenses or LASIK"),
  },
  {
    part: "retina",
    name: "Retina",
    eyebrow: "The retina",
    title: "The screen at the",
    accent: "back",
    titleEnd: " of the eye.",
    body: "The retina is the thin, light-sensitive layer that turns light into signals. Diabetes and high blood pressure can damage it quietly, with no symptoms at first. Our widefield fundus camera photographs a wide area of the retina in seconds, so your doctor can check it and show you what they see.",
    links: [
      { label: "Diabetic retinopathy guide", href: "/blog/diabetic-retinopathy-symptoms-screening-stages-treatment/" },
      { label: "Eye check-up after 40", href: "/blog/eye-checkup-after-forty-tests-frequency-warning-signs/" },
    ],
    ask: ask("a retina check"),
  },
  {
    part: "nerve",
    name: "Optic nerve",
    eyebrow: "The optic nerve",
    title: "The cable that",
    accent: "carries",
    titleEnd: " your sight.",
    body: "The optic nerve carries everything you see to the brain. In glaucoma it is damaged slowly, often by raised eye pressure, and side vision fades so gradually that most people do not notice. Dr. Sachin Mungale, a fellowship-trained glaucoma specialist, checks the pressure, the nerve and your field of vision, and treats with drops, laser or surgery.",
    links: [
      { label: "Glaucoma evaluation", href: "/treatments/glaucoma-evaluation/" },
      { label: "Glaucoma treatments", href: "/treatments/glaucoma-treatments/" },
    ],
    ask: ask("glaucoma care"),
  },
];

export function InsideYourEye() {
  return (
    <section className="bg-porcelain px-3 py-3 lg:px-5 lg:py-5" aria-labelledby="specialties-heading">
      <div className="relative overflow-clip rounded-[28px] lg:rounded-[40px] bg-[#0d1420]">
        <div className="relative mx-auto max-w-site px-6 pt-16 pb-12 lg:px-gutter lg:pt-24 lg:pb-20">
          <Reveal className="max-w-[720px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff8f8f]">
              Our specialties
            </p>
            <h2
              id="specialties-heading"
              className="mt-4 font-display-hero text-white tracking-[-0.015em] leading-[1.03] text-[38px] sm:text-[48px] lg:text-[64px]"
            >
              Inside your eye, <em className="italic text-[#ff8f8f]">simply</em> explained.
            </h2>
            <p className="mt-5 max-w-[560px] text-[17px] lg:text-[18px] leading-relaxed text-white/65">
              Follow light from the front of the eye to the back. Each part has
              its own problems, and its own specialist care at Mungale Eye
              Hospital.
            </p>
          </Reveal>

          <div className="mt-10 lg:mt-6">
            <EyeExplainer chapters={CHAPTERS} />
          </div>

          <div className="mt-12 lg:mt-4 border-t border-white/10 pt-6">
            <BlinkCounter />
          </div>
        </div>
      </div>
    </section>
  );
}
