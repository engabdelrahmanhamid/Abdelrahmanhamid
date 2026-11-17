import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import { format, type Dictionary } from "@/lib/i18n";

const clientLogos = [
  { name: "Salasa", image: "/logos/salasa.png" },
  { name: "Derosa", image: "/logos/derosa.png" },
  { name: "Rawaq Al-Hikma", image: "/logos/rawaq.png" },
  { name: "Altanfeethiah", image: "/logos/altanfeethiah.png" },
  { name: "Digital Link", image: "/logos/digital-link.png" },
  { name: "Orchestra", image: "/logos/orchestra.png" },
];

export default function ClientLogosSection({ copy }: { copy: Dictionary["clients"] }) {
  return (
    <section aria-labelledby="clients-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <Eyebrow>{copy.eyebrow}</Eyebrow>

          <h2
            id="clients-heading"
            className="mt-3 text-4xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-black sm:text-6xl"
          >
            {copy.title}
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clientLogos.map((logo) => (
            <li
              key={logo.name}
              className="group flex h-36 items-center justify-center rounded-3xl border border-black/10 bg-white px-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-24 w-full">
                <Image
                  src={logo.image}
                  alt={format(copy.logoAlt, { name: logo.name })}
                  fill
                  className="object-contain transition duration-300 group-hover:scale-120"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
