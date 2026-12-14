import { ArtImage } from "@/components/ui/ArtImage";
import { Reveal } from "@/components/ui/motion";
import { REAL } from "@/lib/images";

const FACTS = [
  { big: "Since 2007", label: "Mungale Eye Hospital" },
  { big: "Kothi, Vadodara", label: "2nd Floor, Vinraj Plaza" },
  { big: "Referral centre", label: "for cornea & glaucoma" },
];

export function TeamBand() {
  return (
    <section className="bg-background overflow-hidden">
      <div className="mx-auto max-w-site px-6 py-[88px] lg:px-gutter lg:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Our team
            </p>
            <h2 className="mt-4 font-display-hero text-on-surface tracking-[-0.015em] leading-[1.05] text-[36px] sm:text-[44px] lg:text-[54px]">
              The people behind <em className="italic text-brand-red">your care</em>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[17px] lg:text-[18px] leading-relaxed text-on-surface-variant">
            Our strength isn&apos;t just in machines or microscopes, it&apos;s in our
            people.
          </p>
        </Reveal>

        <div className="team-photo mt-10 lg:mt-14 mx-auto max-w-[1600px] overflow-hidden rounded-[28px] ring-1 ring-secondary/10 aspect-[4/3] md:aspect-[16/9]">
          <ArtImage
            d={REAL.team.d}
            m={REAL.team.m}
            alt="The Mungale Eye Hospital team together in the lobby"
            sizes="(min-width: 1600px) 1320px, 100vw"
            className="h-full w-full"
            imgClassName="team-photo-img h-full w-full object-cover object-[50%_45%]"
          />
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {FACTS.map((f, i) => (
            <Reveal key={f.big} delay={i * 0.06}>
              <li className="h-full rounded-[18px] bg-paper ring-1 ring-line p-6">
                <span aria-hidden="true" className="block h-[3px] w-8 rounded-full bg-brand-red" />
                <p className="mt-4 font-display-hero text-ink tracking-tight leading-tight text-[26px] lg:text-[30px]">
                  {f.big}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-on-surface-variant">{f.label}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
