import { getDictionary, type Locale } from "@/lib/i18n";
import AboutSection from "./AboutSection";
import ClientLogosSection from "./ClientLogosSection";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";
import HeroSection from "./HeroSection";
import LatestProjectsSection from "./LatestProjectsSection";
import ProcessSection from "./ProcessSection";
import ServicesSection from "./ServicesSection";

// Order: who → proof (logos, work) → what (services) → how (process) → about → objections (FAQ) → contact.
export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <main id="main" className="w-full bg-white text-black">
      <HeroSection dict={dict} locale={locale} />
      <ClientLogosSection copy={dict.clients} />
      <LatestProjectsSection copy={dict.work} locale={locale} />
      <ServicesSection copy={dict.services} whatsappMessage={dict.contactLinks.whatsappMessage} />
      <ProcessSection copy={dict.process} />
      <AboutSection dict={dict} />
      {/* TestimonialSection stays hidden until real client quotes are available. */}
      <FaqSection copy={dict.faq} whatsappMessage={dict.contactLinks.whatsappMessage} />
      <ContactSection dict={dict} />
    </main>
  );
}
