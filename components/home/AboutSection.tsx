import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import type { Dictionary } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";

export default function AboutSection({ dict }: { dict: Dictionary }) {
  const copy = dict.about;
  const photo = siteConfig.about.photo;

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Without a photo, the logo placeholder is shown on large screens only. */}
        <div
          className={`relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[30px] bg-neutral-950 shadow-[0_18px_55px_rgba(0,0,0,0.12)] ${
            photo ? "" : "hidden lg:block"
          }`}
        >
          {photo ? (
            <Image src={photo} alt={copy.photoAlt} fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-6 p-10 text-center text-white">
              <Image src="/logo.png" alt="" width={128} height={128} />
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/60">{copy.location}</p>
            </div>
          )}
          <div aria-hidden="true" className="absolute -bottom-10 -end-10 h-40 w-40 rounded-full bg-accent/25 blur-2xl" />
        </div>

        <div>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2
            id="about-heading"
            className="mt-4 text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl"
          >
            {copy.greeting}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">{copy.bio}</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">{copy.mission}</p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {copy.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end rounded-2xl border border-black/10 p-4">
                <dt className="mt-1 text-xs leading-5 text-black/65">{stat.label}</dt>
                <dd
                  className={`font-display font-black tracking-[-0.03em] text-black ${
                    stat.value.length > 5 ? "text-2xl sm:text-[1.65rem]" : "text-3xl sm:text-4xl"
                  }`}
                >
                  {/* <bdi> keeps values like "4+" in the right order inside RTL text. */}
                  <bdi>{stat.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href={whatsappLink(dict.contactLinks.whatsappMessage)}
              external
              surface="light"
              icon={<FaWhatsapp size={18} aria-hidden="true" />}
            >
              {copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="#work" variant="outline" surface="light">
              {copy.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
