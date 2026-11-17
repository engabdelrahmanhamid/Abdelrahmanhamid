import ApproachSection from "@/components/home/ApproachSection";
import ContactSection from "@/components/home/ContactSection";
import FaqSection from "@/components/home/FaqSection";
import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import LatestProjectsSection from "@/components/home/LatestProjectsSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import ScrollServicesSection from "@/components/home/ScrollServicesSection";

export default function Home() {
  return (
    <main id="main" className="w-full bg-white text-black">
      <HeroSection />
      <ScrollServicesSection />
      <IntroSection />
      <MarqueeSection />
      <LatestProjectsSection />
      <ApproachSection />
      {/* TestimonialSection stays hidden until real client quotes are available. */}
      <FaqSection />
      <ContactSection />
    </main>
  );
}
