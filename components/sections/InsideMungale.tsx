import Image from "next/image";
import { ArtImage } from "@/components/ui/ArtImage";
import { Reveal } from "@/components/ui/motion";
import { REAL } from "@/lib/images";

// ─── Inside Mungale Eye Hospital — a real-photo bento right after the
// hero. Every picture was taken at the hospital; captions name the place
// or the step, never a patient. Tiles lift a little on hover.

const G = "/images/gallery/";

type Tile = {
  src?: string;
  alt: string;
  caption: string;
  className: string;
  pos: string;
};

const TILES: Tile[] = [
  {
    src: G + "IMG_2174-scaled.jpg",
    alt: "A Mungale Eye Hospital team member at a diagnostic machine",
    caption: "Tests done in-house",
    className: "lg:col-span-3 lg:row-span-2",
    pos: "object-[50%_40%]",
  },
  {
    src: G + "IMG_2239-scaled.jpg",
    alt: "A doctor reviewing an eye scan on a monitor at Mungale Eye Hospital",
    caption: "Scans explained on screen",
    className: "lg:col-span-3",
    pos: "object-[50%_30%]",
  },
  {
    src: G + "IMG_2098-scaled.jpg",
    alt: "The optical counter with rows of spectacle frames at Mungale Eye Hospital",
    caption: "Optical counter",
    className: "lg:col-span-3",
    pos: "object-[50%_20%]",
  },
];

function PhotoTile({ t }: { t: Tile }) {
  return (
    <figure
      className={
        "group relative min-h-[240px] overflow-hidden rounded-[24px] ring-1 ring-secondary/10 " + t.className
      }
    >
      {t.src && (
        <Image
          src={t.src}
          alt={t.alt}
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          loading="lazy"
          className={
            "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none " +
            t.pos
          }
        />
      )}
      <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-semibold text-ink backdrop-blur-md">
        {t.caption}
      </figcaption>
    </figure>
  );
}

export function InsideMungale() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-site px-6 lg:px-gutter">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Inside Mungale Eye Hospital
            </p>
            <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[34px] sm:text-[42px] lg:text-[52px]">
              Every examination, done by a specialist, explained in{" "}
              <em className="italic text-brand-red">plain</em> words.
            </h2>
          </Reveal>
        </div>

        <Reveal className="mt-10 lg:mt-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[260px_260px] lg:gap-5">
            <figure className="group relative min-h-[360px] overflow-hidden rounded-[24px] ring-1 ring-secondary/10 sm:col-span-2 lg:col-span-6 lg:row-span-2">
              <ArtImage
                d={REAL.sachin.d}
                alt="Dr. Sachin Mungale at the slit lamp"
                sizes="(min-width: 1024px) 620px, 90vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,rgba(14,17,22,0)_0%,rgba(14,17,22,0.75)_100%)]"
              />
              <figcaption className="absolute bottom-5 left-5 right-5 text-white">
                <span className="block text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75">
                  Slit-lamp examination
                </span>
                <span className="mt-1 block font-display-hero text-[22px] lg:text-[26px] leading-tight">
                  Dr. Sachin Mungale · Kothi, Vadodara
                </span>
              </figcaption>
            </figure>
            {TILES.map((t) => (
              <PhotoTile key={t.caption} t={t} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
