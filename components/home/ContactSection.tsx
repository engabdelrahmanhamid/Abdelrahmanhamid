import { FaEnvelope, FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";
import { mailtoLink, whatsappLink } from "@/lib/siteConfig";

/** Final call to action: the page's one full orange band. Text stays black on orange for contrast. */
export default function ContactSection({ dict }: { dict: Dictionary }) {
  const copy = dict.contact;

  return (
    <Section id="contact" labelledBy="contact-heading" tone="accent" className="relative overflow-hidden">
      {/* Large faint ring for depth; decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -end-40 h-[30rem] w-[30rem] rounded-full border-[3rem] border-black/[0.06]"
      />

      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 id="contact-heading" className="text-balance text-display font-black">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-black/75 sm:text-lg sm:leading-8">{copy.text}</p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink
            href={whatsappLink(dict.contactLinks.whatsappMessage)}
            external
            surface="light"
            icon={<FaWhatsapp size={18} aria-hidden="true" />}
          >
            {copy.whatsappCta}
          </ButtonLink>
          <ButtonLink
            href={mailtoLink(dict.contactLinks.emailSubject)}
            variant="outline"
            surface="light"
            icon={<FaEnvelope size={16} aria-hidden="true" />}
          >
            {copy.emailCta}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
