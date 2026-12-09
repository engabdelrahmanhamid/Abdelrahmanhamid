import type { CSSProperties } from "react";
import Image from "next/image";
import { format, type Dictionary } from "@/lib/i18n";

// Logo files are trimmed to their content; width/height are the files' pixel sizes.
const clientLogos = [
  { name: "Salasa", image: "/logos/salasa.png", width: 228, height: 75 },
  { name: "Derosa", image: "/logos/derosa.png", width: 648, height: 107 },
  { name: "Rawaq Al-Hikma", image: "/logos/rawaq.png", width: 237, height: 258 },
  { name: "Altanfeethiah", image: "/logos/altanfeethiah.png", width: 648, height: 218 },
  { name: "Digital Link", image: "/logos/digital-link.png", width: 533, height: 248 },
  { name: "Orchestra", image: "/logos/orchestra.png", width: 647, height: 130 },
];

/**
 * Display height (px) that gives every logo roughly the same visual area, so wide wordmarks
 * and square marks look balanced. Capped so square logos don't tower over the row.
 */
const LOGO_AREA = 5000;
const MAX_HEIGHT = 56;
const logoHeight = (width: number, height: number) =>
  Math.round(Math.min(MAX_HEIGHT, Math.sqrt(LOGO_AREA / (width / height))));

/** Compact logo strip. Logos are shown as uniform black silhouettes and turn full colour on hover. */
export default function ClientLogosSection({ copy }: { copy: Dictionary["clients"] }) {
  return (
    <section aria-labelledby="clients-heading" className="border-b border-line bg-white px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="clients-heading" className="text-center font-sans text-sm font-semibold text-black/60 sm:text-base">
          {copy.title}
        </h2>

        <ul className="mt-8 grid grid-cols-3 items-center gap-x-6 gap-y-8 sm:mt-10 sm:grid-cols-6 sm:gap-x-10">
          {clientLogos.map((logo) => (
            <li key={logo.name} className="flex h-14 items-center justify-center sm:h-16">
              <Image
                src={logo.image}
                alt={format(copy.logoAlt, { name: logo.name })}
                width={logo.width}
                height={logo.height}
                sizes="180px"
                style={{ "--logo-h": `${logoHeight(logo.width, logo.height)}px` } as CSSProperties}
                className="h-[calc(var(--logo-h)*0.8)] w-auto max-w-full object-contain opacity-70 brightness-0 transition duration-300 hover:opacity-100 hover:brightness-100 sm:h-(--logo-h)"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
