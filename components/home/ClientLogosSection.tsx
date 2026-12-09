import type { CSSProperties } from "react";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import { format, type Dictionary } from "@/lib/i18n";

// Logo files are trimmed to their content; width/height are the files' pixel sizes.
const clientLogos = [
  { name: "Salasa", image: "/logos/salasa.png", width: 228, height: 75 },
  { name: "Derosa", image: "/logos/derosa.png", width: 648, height: 107 },
  {
    name: "Rawaq Al-Hikma",
    image: "/logos/rawaq.png",
    width: 237,
    height: 258,
  },
  {
    name: "Altanfeethiah",
    image: "/logos/altanfeethiah.png",
    width: 648,
    height: 218,
  },
  {
    name: "Digital Link",
    image: "/logos/digital-link.png",
    width: 533,
    height: 248,
  },
  { name: "Orchestra", image: "/logos/orchestra.png", width: 647, height: 130 },
];

type Logo = (typeof clientLogos)[number];

/**
 * Display height (px) that gives every logo roughly the same visual area, so wide wordmarks
 * and square marks look balanced. Capped so square logos don't tower over the row.
 */
const LOGO_AREA = 7000;
const MAX_HEIGHT = 68;
const logoHeight = ({ width, height }: Logo) =>
  Math.round(Math.min(MAX_HEIGHT, Math.sqrt(LOGO_AREA / (width / height))));

// The second row runs the other way, starting from the middle of the list so the rows don't mirror each other.
const rows = [clientLogos, [...clientLogos.slice(3), ...clientLogos.slice(0, 3)]];

/**
 * Dark band with two rows of white logos scrolling in opposite directions. The rows pause on hover.
 * With reduced motion the rows stop and the logos wrap into a static grid.
 */
export default function ClientLogosSection({ copy }: { copy: Dictionary["clients"] }) {
  return (
    <section aria-labelledby="clients-heading" className="border-t border-white/10 bg-ink py-16 text-white sm:py-24">
      {/* Same gutters as <Section>, so the heading lines up with the other sections. */}
      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Eyebrow tone="dark" className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 rounded-[2px] bg-accent" />
            {copy.eyebrow}
          </Eyebrow>
          <h2 id="clients-heading" className="mt-4 max-w-2xl text-balance text-3xl font-black sm:text-4xl">
            {copy.title}
          </h2>
        </div>
      </div>

      {/* One accessible list; the scrolling rows below are decorative copies of it. */}
      <ul className="sr-only">
        {clientLogos.map((logo) => (
          <li key={logo.name}>{format(copy.logoAlt, { name: logo.name })}</li>
        ))}
      </ul>

      <div aria-hidden="true" className="mt-12 space-y-10 sm:mt-16 sm:space-y-14">
        {rows.map((row, index) => (
          <div
            key={index}
            className="marquee-row overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]"
          >
            <div
              className={`marquee flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center ${
                index === 1 ? "marquee-reverse" : ""
              }`}
              style={
                {
                  "--marquee-duration": `${index === 1 ? 46 : 40}s`,
                } as CSSProperties
              }
            >
              {/* Two identical halves, each wide enough to fill a large screen (the list twice). */}
              {[0, 1].map((half) => (
                <ul
                  key={half}
                  className={`flex shrink-0 items-center ${half === 1 ? "motion-reduce:hidden" : "motion-reduce:flex-wrap motion-reduce:justify-center"}`}
                >
                  {[...row, ...row].map((logo, i) => (
                    <li
                      key={`${logo.name}-${i}`}
                      className={`flex h-20 items-center px-8 sm:px-12 ${i >= row.length ? "motion-reduce:hidden" : ""}`}
                    >
                      <Image
                        src={logo.image}
                        alt=""
                        width={logo.width}
                        height={logo.height}
                        sizes="220px"
                        style={
                          {
                            "--logo-h": `${logoHeight(logo)}px`,
                          } as CSSProperties
                        }
                        className="h-[calc(var(--logo-h)*0.75)] w-auto max-w-none opacity-80 brightness-0 invert transition-opacity duration-300 hover:opacity-100 sm:h-(--logo-h)"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
