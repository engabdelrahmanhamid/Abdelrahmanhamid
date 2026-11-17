import Image from "next/image";
import { FaEnvelope, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactSection() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="relative">
      <div className="relative h-[420px]">
        <Image src="/bg.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-4 text-white sm:px-8">
          <h2 className="text-4xl font-black uppercase sm:text-6xl">Let&apos;s meet!</h2>
          <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
            Ready to build a premium website that reflects your brand and drives results? Let&apos;s start your next
            project.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={siteConfig.mailto}
              className="inline-flex items-center gap-2 rounded-full border border-white px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              <FaEnvelope size={16} aria-hidden="true" />
              Email Me
            </a>
          </div>
        </div>
      </div>

      <footer className="border-t border-black/10 bg-white px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xl font-black">Abdelrahman.</p>
          <div className="flex items-center gap-4 text-black/70">
            <a href={siteConfig.mailto} aria-label="Email" className="transition hover:text-black">
              <FaEnvelope size={16} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="transition hover:text-black"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition hover:text-black"
            >
              <FaInstagram size={16} aria-hidden="true" />
            </a>
            {siteConfig.socials.linkedin && (
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-black"
              >
                <FaLinkedinIn size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <p className="text-xs text-black/60">
            Copyright © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
