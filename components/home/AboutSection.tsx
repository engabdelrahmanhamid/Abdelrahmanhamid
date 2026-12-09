import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";

/**
 * Heading (and portrait, once `siteConfig.about.photo` is set) on the start side, story and CTAs
 * on the end side, then a full-width row of stats.
 */
export default function AboutSection({ dict }: { dict: Dictionary }) {
  const copy = dict.about;
  const photo = siteConfig.about.photo;

  return (
    <Section id="about" labelledBy="about-heading">
      <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id="about-heading" className="mt-4 text-balance text-heading font-black">
            {copy.greeting}
          </h2>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-black/60">
            <FiMapPin aria-hidden="true" className="text-accent-strong" />
            {copy.location}
          </p>

          {photo && (
            <div className="relative mt-8 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-mist">
              <Image src={photo} alt={copy.photoAlt} fill sizes="(max-width: 1024px) 90vw, 30vw" className="object-cover" />
            </div>
          )}
        </div>

        <div>
          <p className="text-lg leading-8 text-black/80 sm:text-xl sm:leading-9">{copy.bio}</p>
          <p className="mt-5 text-base leading-7 text-black/65">{copy.mission}</p>

          <div className="mt-8 flex flex-wrap gap-3">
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

      <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 sm:mt-16 lg:grid-cols-4">
        {copy.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-64 text-sm leading-6 text-black/60">{stat.label}</dt>
            <dd
              className={`font-display font-black text-ink ${
                stat.value.length > 5 ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {/* <bdi> keeps values like "4+" in the right order inside RTL text. */}
              <bdi>{stat.value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
