import Image from "next/image";
import { Reveal } from "@/components/ui/motion";
import { ReelPlayer } from "@/components/sections/ReelPlayer";
import { instagramItems, type InstagramItem } from "@/content/instagram";
import { siteConfig } from "@/content/site";

// ─── On Instagram — self-hosted reel covers + photo post (quiet band).
// Cards are server-rendered; ReelPlayer adds the single client island
// (native <dialog>, video src set only on click). A profile card sits
// beside the heading; the cards run in one snap-scroll rail, staggered
// on desktop. Renders nothing when the data file is empty.
const CARD_SIZES = "(min-width: 640px) 260px, 64vw";

const cardFrame =
  "group relative block w-full aspect-[9/16] overflow-hidden rounded-[22px] shadow-[0_14px_34px_rgba(14,17,22,0.12)] bg-mist text-left ring-1 ring-secondary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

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
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/25 text-white ring-1 ring-white/50 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-ink motion-reduce:transition-none">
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
      <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
        {item.type === "reel" ? "Reel" : "Post"}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4">
        <span className="block text-[13.5px] font-semibold leading-snug text-white">
          {item.title}
        </span>
      </span>
    </>
  );
}

const IG_GRADIENT =
  "bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_50%,#6228d7_100%)]";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function InstagramSection() {
  const items = instagramItems.slice(0, 8);
  if (items.length === 0) return null;
  const reels = items.filter((i) => i.type === "reel").length;

  return (
    <section className="overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              On Instagram
            </p>
            <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
              From our <em className="italic text-brand-red">clinic</em>.
            </h2>
            <p className="mt-4 text-[17px] lg:text-[18px] leading-relaxed text-on-surface-variant max-w-xl">
              Short videos and quiet moments from the hospital. Tap a reel to
              watch it right here.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center gap-4 rounded-[20px] bg-paper p-3 pr-4 ring-1 ring-line shadow-[0_10px_30px_rgba(14,17,22,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(14,17,22,0.1)] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span className={"flex h-14 w-14 shrink-0 items-center justify-center rounded-full p-[2.5px] " + IG_GRADIENT}>
                <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-paper p-1.5">
                  <Image
                    src="/images/hero/httpsmungaleeyehospital-logo.svg"
                    alt=""
                    width={48}
                    height={20}
                    className="h-auto w-full"
                  />
                </span>
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-on-surface">@mungaleeyehospital</span>
                <span className="block text-[13px] text-on-surface-variant">
                  {reels} recent reels · Kothi, Vadodara
                </span>
              </span>
              <span
                className={
                  "ml-auto inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-white transition-transform duration-200 group-hover:scale-[1.03] sm:ml-4 " +
                  IG_GRADIENT
                }
              >
                <InstagramGlyph className="h-4 w-4" />
                Follow
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <ReelPlayer>
            <ul className="ig-rail -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-12 no-scrollbar lg:-mx-12 lg:gap-5 lg:px-12">
              {items.map((item, i) => (
                <li
                  key={item.id}
                  className={
                    "w-[64vw] max-w-[260px] shrink-0 snap-start sm:w-[240px] lg:w-[250px] " +
                    (i % 2 === 1 ? "lg:mt-10" : "")
                  }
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
          <p aria-hidden="true" className="mt-1 text-[13px] font-medium text-on-surface-variant">
            Scroll sideways for more →
          </p>
        </Reveal>
      </div>
    </section>
  );
}
