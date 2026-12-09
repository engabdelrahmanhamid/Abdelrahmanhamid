import Image from "next/image";
import { FaEnvelope, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import { format, type Dictionary } from "@/lib/i18n";
import { mailtoLink, siteConfig, whatsappLink } from "@/lib/siteConfig";

export default function ContactSection({ dict }: { dict: Dictionary }) {
  const copy = dict.contact;
  const whatsapp = whatsappLink(dict.contactLinks.whatsappMessage);
  const mailto = mailtoLink(dict.contactLinks.emailSubject);
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="relative">
      <div className="relative h-[420px]">
        <Image src="/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-4 text-white sm:px-8">
          <h2 className="text-4xl font-black uppercase sm:text-6xl">{copy.title}</h2>
          <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">{copy.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={whatsapp} external icon={<FaWhatsapp size={18} aria-hidden="true" />}>
              {copy.whatsappCta}
            </ButtonLink>
            <ButtonLink href={mailto} variant="outline" icon={<FaEnvelope size={16} aria-hidden="true" />}>
              {copy.emailCta}
            </ButtonLink>
          </div>
        </div>
      </div>

      <footer className="border-t border-black/10 bg-white px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-display text-xl font-black">{copy.footerBrand}</p>
          <div className="flex items-center gap-4 text-black/70">
            <a href={mailto} aria-label={copy.aria.email} className="transition hover:text-black">
              <FaEnvelope size={16} aria-hidden="true" />
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.aria.whatsapp}
              className="transition hover:text-black"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.aria.instagram}
              className="transition hover:text-black"
            >
              <FaInstagram size={16} aria-hidden="true" />
            </a>
            {siteConfig.socials.linkedin && (
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.aria.linkedin}
                className="transition hover:text-black"
              >
                <FaLinkedinIn size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <p className="text-xs text-black/60">{format(copy.copyright, { year })}</p>
        </div>
      </footer>
    </section>
  );
}
