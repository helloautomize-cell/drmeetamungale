import Image from "next/image";
import { Reveal } from "@/components/ui/motion";
import { ReelPlayer } from "@/components/sections/ReelPlayer";
import { instagramItems, type InstagramItem } from "@/content/instagram";
import { siteConfig } from "@/content/site";

// ─── On Instagram — self-hosted reel covers + photo post (quiet band).
// Cards are server-rendered; ReelPlayer adds the single client island
// (native <dialog>, video src set only on click). Mobile is the site's
// standard snap-scroll row (SpecialtiesShowcase/PatientJourney pattern),
// desktop a 4-col grid. Renders nothing when the data file is empty.
const CARD_SIZES =
  "(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 64vw";

const cardFrame =
  "group relative block w-full aspect-[9/16] overflow-hidden rounded-[16px] bg-mist text-left ring-1 ring-secondary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

const cardImage =
  "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

function CardChrome({ item }: { item: InstagramItem }) {
  return (
    <>
      <Image
        src={item.image}
        alt={item.alt}
        fill
        loading="lazy"
        sizes={CARD_SIZES}
        className={cardImage}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/15 to-transparent"
      />
      {item.type === "reel" ? (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-ink shadow-brand-md transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-5 w-5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 p-4">
        <span className="block text-[13.5px] font-semibold leading-snug text-white">
          {item.title}
        </span>
      </span>
    </>
  );
}

export function InstagramSection() {
  const items = instagramItems.slice(0, 8);
  if (items.length === 0) return null;

  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
            On Instagram
          </p>
          <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
            From our clinic.
          </h2>
          <p className="mt-4 text-[17px] lg:text-[18px] leading-relaxed text-on-surface-variant max-w-xl">
            Short videos and quiet moments from the hospital, posted at{" "}
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-quiet font-semibold text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:rounded"
            >
              <span className="cta-quiet-text">@mungaleeyehospital</span>
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="mt-12 lg:mt-16">
          <ReelPlayer>
            <ul className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 no-scrollbar md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="w-[64vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
                >
                  {item.video ? (
                    <button
                      type="button"
                      data-video={item.video}
                      data-image={item.image}
                      data-title={item.title}
                      data-href={item.href}
                      aria-label={"Play video: " + item.title}
                      className={cardFrame}
                    >
                      <CardChrome item={item} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={"View on Instagram: " + item.title}
                      className={cardFrame}
                    >
                      <CardChrome item={item} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </ReelPlayer>
        </Reveal>

        <Reveal className="mt-12 lg:mt-14">
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-transparent px-6 py-3 font-label-md text-label-md font-semibold text-on-surface shadow-sm ring-1 ring-inset ring-secondary/30 transition-all hover:bg-secondary hover:text-white hover:ring-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            Follow us on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
