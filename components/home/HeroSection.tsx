import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/siteConfig";

export default function HeroSection({ dict }: { dict: Dictionary }) {
  const copy = dict.hero;

  return (
    <section id="home" className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-neutral-900 pt-[var(--nav-h)]">
      <Image src="/bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center text-white">
        <Eyebrow tone="dark" className="fade-up">
          {copy.eyebrow}
        </Eyebrow>
        <h1 className="fade-up fade-delay-1 mt-5 text-[clamp(2rem,10vw,3rem)] font-black uppercase leading-none tracking-wide sm:text-7xl">
          {copy.name}
        </h1>
        <p className="fade-up fade-delay-2 mt-6 max-w-2xl text-base text-white/90 sm:text-xl">{copy.tagline}</p>
        <div className="fade-up fade-delay-2 mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink
            href={whatsappLink(dict.contactLinks.whatsappMessage)}
            external
            icon={<FaWhatsapp size={18} aria-hidden="true" />}
          >
            {copy.primaryCta}
          </ButtonLink>
          <ButtonLink href="#work" variant="outline">
            {copy.secondaryCta}
          </ButtonLink>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-6 z-10 text-3xl text-white/70">
        ⌄
      </div>
    </section>
  );
}
