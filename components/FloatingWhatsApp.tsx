import { FaWhatsapp } from "react-icons/fa";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/siteConfig";

/** Always-available WhatsApp shortcut, the main lead channel for this audience. */
export default function FloatingWhatsApp({ dict }: { dict: Dictionary }) {
  return (
    <a
      href={whatsappLink(dict.contactLinks.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.floatingWhatsApp}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.3)] sm:bottom-6 sm:end-6"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}
