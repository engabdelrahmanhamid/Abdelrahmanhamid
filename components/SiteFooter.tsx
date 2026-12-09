import type { ReactNode } from "react";
import { FaEnvelope, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { format, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { mailtoLink, siteConfig, whatsappLink } from "@/lib/siteConfig";

const sections = ["work", "services", "process", "about"] as const;

/** "966564029887" → "+966 56 402 9887" */
function formatPhone(number: string) {
  return `+${number.slice(0, 3)} ${number.slice(3, 5)} ${number.slice(5, 8)} ${number.slice(8)}`;
}

export default function SiteFooter({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const copy = dict.footer;
  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const year = new Date().getFullYear();
  const instagramHandle = siteConfig.socials.instagram.replace(/\/$/, "").split("/").pop();

  const links = [
    { label: dict.nav.links.home, href: localePath[locale] },
    ...sections.map((id) => ({ label: dict.nav.links[id], href: `#${id}` })),
    { label: copy.faqLink, href: "#faq" },
    { label: dict.nav.links.contact, href: "#contact" },
  ];

  return (
    <footer className="bg-ink px-5 pb-24 pt-16 text-white sm:px-8 sm:pb-8 sm:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-2xl font-black">{copy.brand}</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">{copy.tagline}</p>
          </div>

          <nav aria-labelledby="footer-links-heading">
            <h2 id="footer-links-heading" className="font-sans text-xs font-semibold uppercase tracking-wider text-accent-soft">
              {copy.linksTitle}
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/75 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-accent-soft">
              {copy.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <ContactItem icon={<FaWhatsapp aria-hidden="true" />} label={copy.labels.whatsapp}>
                <a
                  href={whatsappLink(dict.contactLinks.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {/* Phone numbers always read left to right, even in Arabic. */}
                  <bdi dir="ltr">{formatPhone(siteConfig.whatsappNumber)}</bdi>
                </a>
              </ContactItem>
              <ContactItem icon={<FaEnvelope aria-hidden="true" />} label={copy.labels.email}>
                <a href={mailtoLink(dict.contactLinks.emailSubject)} className="break-all transition hover:text-white">
                  {siteConfig.email}
                </a>
              </ContactItem>
              <ContactItem icon={<FaInstagram aria-hidden="true" />} label={copy.labels.instagram}>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  <bdi dir="ltr">@{instagramHandle}</bdi>
                </a>
              </ContactItem>
              {siteConfig.socials.linkedin && (
                <ContactItem icon={<FaLinkedinIn aria-hidden="true" />} label={copy.labels.linkedin}>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    {siteConfig.name}
                  </a>
                </ContactItem>
              )}
            </ul>
          </div>
        </div>

        {/* Extra space at the bottom (mobile) and end (desktop) keeps this row clear of the floating WhatsApp button. */}
        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:pe-20">
          <p>{format(copy.copyright, { year })}</p>
          <a
            href={localePath[otherLocale]}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={dict.nav.switchLanguageAria}
            className="self-start rounded-full border border-white/20 px-3 py-1 font-semibold text-white/80 transition hover:border-white hover:text-white sm:self-auto"
          >
            {dict.nav.switchLanguage}
          </a>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-white/75">
      <span className="text-accent-soft">{icon}</span>
      <span className="sr-only">{label}: </span>
      {children}
    </li>
  );
}
