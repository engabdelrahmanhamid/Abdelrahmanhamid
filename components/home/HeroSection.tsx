import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/siteConfig";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";

export default function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-neutral-900">
      <Image src="/bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center text-white">
        <Eyebrow tone="dark" className="fade-up">
          Creative Web Design & Development
        </Eyebrow>
        <h1 className="fade-up fade-delay-1 mt-5 text-[clamp(2rem,10vw,3rem)] font-black uppercase leading-none tracking-wide sm:text-7xl">
          Abdelrahman Hamid
        </h1>
        <p className="fade-up fade-delay-2 mt-6 max-w-2xl text-base text-white/90 sm:text-xl">
        I design modern websites and digital experiences for brands that want to look professional and convert better.
        </p>
        <div className="fade-up fade-delay-2 mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={siteConfig.whatsapp} external icon={<FaWhatsapp size={18} aria-hidden="true" />}>
            Start a Project
          </ButtonLink>
          <ButtonLink href="#work" variant="outline">
            View Work
          </ButtonLink>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-6 z-10 text-3xl text-white/70">⌄</div>
    </section>
  );
}
