import AboutSection from "@/components/home/AboutSection";
import ClientLogosSection from "@/components/home/ClientLogosSection";
import ContactSection from "@/components/home/ContactSection";
import FaqSection from "@/components/home/FaqSection";
import HeroSection from "@/components/home/HeroSection";
import LatestProjectsSection from "@/components/home/LatestProjectsSection";
import ProcessSection from "@/components/home/ProcessSection";
import ScrollServicesSection from "@/components/home/ScrollServicesSection";

// Order: who → proof (logos, work) → what (services) → how (process) → about → objections (FAQ) → contact.
export default function Home() {
  return (
    <main id="main" className="w-full bg-white text-black">
      <HeroSection />
      <ClientLogosSection />
      <LatestProjectsSection />
      <ScrollServicesSection />
      <ProcessSection />
      <AboutSection />
      {/* TestimonialSection stays hidden until real client quotes are available. */}
      <FaqSection />
      <ContactSection />
    </main>
  );
}
