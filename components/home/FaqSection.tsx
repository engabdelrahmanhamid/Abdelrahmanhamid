import { FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/siteConfig";

/** Two columns on desktop: heading + WhatsApp prompt (sticky), and the accordion. */
export default function FaqSection({ copy, whatsappMessage }: { copy: Dictionary["faq"]; whatsappMessage: string }) {
  return (
    <Section id="faq" labelledBy="faq-heading" tone="mist" containerClassName="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
        <SectionHeading id="faq-heading" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <ButtonLink
          href={whatsappLink(whatsappMessage)}
          external
          surface="light"
          className="mt-8"
          icon={<FaWhatsapp size={18} aria-hidden="true" />}
        >
          {copy.cta}
        </ButtonLink>
      </div>

      <div className="space-y-3">
        {copy.items.map(({ question, answer }) => (
          <details key={question} className="group rounded-2xl border border-line bg-white px-5 sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-lg text-accent-strong transition group-open:rotate-45 group-open:bg-accent group-open:text-ink"
              >
                +
              </span>
            </summary>
            <p className="-mt-1 pb-5 text-sm leading-7 text-black/70 sm:text-base">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
