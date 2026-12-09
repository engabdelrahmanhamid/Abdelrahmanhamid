import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa";
import { FiBriefcase, FiCheck, FiGrid, FiLayout, FiShoppingBag, FiTarget, FiTool, FiTrendingUp } from "react-icons/fi";
import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading, { Highlight } from "@/components/ui/SectionHeading";
import { format, type Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/siteConfig";
import { mobileCarousel } from "@/components/ui/mobileCarousel";

type ServicesCopy = Dictionary["services"];
type Service = ServicesCopy["items"][number];

const icons: Record<string, IconType> = {
  corporate: FiBriefcase,
  stores: FiShoppingBag,
  uiux: FiLayout,
  landing: FiTarget,
  seo: FiTrendingUp,
  maintenance: FiTool,
};

/** The most productised offer gets the large dark card. */
const HIGHLIGHTED_ID = "stores";

export default function ServicesSection({
  copy,
  whatsappMessage,
}: {
  copy: ServicesCopy;
  /** General WhatsApp message, used by the "not sure?" card. */
  whatsappMessage: string;
}) {
  const highlighted = copy.items.find((item) => item.id === HIGHLIGHTED_ID);
  const others = copy.items.filter((item) => item.id !== HIGHLIGHTED_ID);

  return (
    <Section id="services" labelledBy="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow={copy.eyebrow}
        title={
          <>
            {copy.title.before}
            <Highlight>{copy.title.highlight}</Highlight>
            {copy.title.after}
          </>
        }
        intro={copy.intro}
      />

      {/*
        Highlighted card spans 2 columns. Desktop (3 columns): 3 rows, with the "not sure?" card
        filling the last 2 columns. Tablet (2 columns): it pairs with the last service.
      */}
      <ul className={`mt-10 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 ${mobileCarousel.list}`}>
        {highlighted && <ServiceCard service={highlighted} copy={copy} highlighted />}
        {others.map((service) => (
          <ServiceCard key={service.id} service={service} copy={copy} />
        ))}

        <Card as="li" tone="mist" className="hidden flex-col justify-between gap-6 sm:flex lg:col-span-2 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-2xl font-black sm:text-3xl">{copy.help.title}</h3>
            <p className="mt-3 max-w-lg text-base leading-7 text-black/65">{copy.help.text}</p>
          </div>
          <ButtonLink
            href={whatsappLink(whatsappMessage)}
            external
            surface="light"
            className="shrink-0 self-start lg:self-center"
            icon={<FaWhatsapp size={18} aria-hidden="true" />}
          >
            {copy.help.cta}
          </ButtonLink>
        </Card>
      </ul>

      {/* On phones the services swipe sideways, so the "not sure?" prompt sits below them. */}
      <Card tone="mist" className="mt-4 flex flex-col gap-5 sm:hidden">
        <div>
          <h3 className="text-2xl font-black sm:text-3xl">{copy.help.title}</h3>
          <p className="mt-3 max-w-lg text-base leading-7 text-black/65">{copy.help.text}</p>
        </div>
        <ButtonLink
          href={whatsappLink(whatsappMessage)}
          external
          surface="light"
          className="self-start"
          icon={<FaWhatsapp size={18} aria-hidden="true" />}
        >
          {copy.help.cta}
        </ButtonLink>
      </Card>
    </Section>
  );
}

function ServiceCard({
  service,
  copy,
  highlighted = false,
}: {
  service: Service;
  copy: ServicesCopy;
  highlighted?: boolean;
}) {
  const Icon = icons[service.id] ?? FiGrid;

  return (
    <Card
      as="li"
      tone={highlighted ? "ink" : "paper"}
      className={`flex flex-col ${mobileCarousel.item} ${highlighted ? "sm:col-span-2" : ""}`}
    >
      <div className={highlighted ? "lg:grid lg:grid-cols-2 lg:gap-10" : ""}>
        {/* Icon sits beside the title on phones and above it from `sm` up. */}
        <div>
          <div className="flex items-center gap-3 sm:block">
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${
                highlighted ? "bg-accent text-ink" : "bg-accent/10 text-accent-strong"
              }`}
            >
              <Icon size={20} />
            </span>
            <h3 className={`font-black sm:mt-6 ${highlighted ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
              {service.title}
            </h3>
          </div>
          <p className={`mt-3 text-sm leading-6 sm:text-base sm:leading-7 ${highlighted ? "text-white/70" : "text-black/65"}`}>
            {service.description}
          </p>
        </div>

        <div className={highlighted ? "lg:self-end" : ""}>
          <p
            className={`sr-only text-xs font-semibold uppercase tracking-wider sm:not-sr-only sm:mt-6 sm:block ${
              highlighted ? "text-accent-soft" : "text-black/60"
            }`}
          >
            {copy.includedLabel}
          </p>
          <ul className="mt-4 space-y-2 sm:mt-3 sm:space-y-2.5">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-6">
                <FiCheck
                  aria-hidden="true"
                  className={`mt-1 shrink-0 ${highlighted ? "text-accent" : "text-accent-strong"}`}
                />
                <span className={highlighted ? "text-white/85" : "text-black/75"}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href={whatsappLink(format(copy.askMessage, { service: service.title }))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={format(copy.askAria, { service: service.title })}
        className={`mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm sm:pt-7 font-semibold underline-offset-4 hover:underline ${
          highlighted ? "text-accent-soft" : "text-accent-strong"
        }`}
      >
        <FaWhatsapp size={16} aria-hidden="true" />
        {copy.askCta}
      </a>
    </Card>
  );
}
