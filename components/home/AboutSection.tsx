import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/siteConfig";

const { about } = siteConfig;

const stats = [
  { value: `${about.yearsExperience}+`, label: "Years in the software industry" },
  { value: about.projectsDelivered, label: "Projects delivered" },
  { value: "BSc", label: "Computer Science degree" },
  { value: "KSA", label: `Based in ${about.city}, working ${about.serviceArea}` },
];

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Without a photo, the logo placeholder is shown on large screens only. */}
        <div
          className={`relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden ${about.photo ? "" : "hidden lg:block"} rounded-[30px] bg-neutral-950 shadow-[0_18px_55px_rgba(0,0,0,0.12)]`}
        >
          {about.photo ? (
            <Image
              src={about.photo}
              alt={`Portrait of ${siteConfig.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-6 p-10 text-center text-white">
              <Image src="/logo.png" alt="" width={128} height={128} />
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/60">
                {about.city} · Saudi Arabia
              </p>
            </div>
          )}
          <div aria-hidden="true" className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-accent/25 blur-2xl" />
        </div>

        <div>
          <Eyebrow>About Me</Eyebrow>
          <h2
            id="about-heading"
            className="mt-4 text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl"
          >
            Hi, I&apos;m {about.firstName}.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">
            I&apos;m a web designer and developer based in {about.city}, with {about.yearsExperience} years of
            experience in the software industry and a {about.education}. I&apos;ve delivered {about.projectsDelivered}{" "}
            projects for businesses {about.serviceArea}: company websites, Salla and Zid stores, and SaaS products.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
            Your website should tell your story and help you grow. I combine clean design, solid engineering and
            SEO-friendly structure, so your site looks premium, loads fast, and turns visitors into customers.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end rounded-2xl border border-black/10 p-4">
                <dt className="mt-1 text-xs leading-5 text-black/65">{stat.label}</dt>
                <dd className="text-3xl font-black tracking-[-0.03em] text-black sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href={siteConfig.whatsapp}
              external
              surface="light"
              icon={<FaWhatsapp size={18} aria-hidden="true" />}
            >
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href="#work" variant="outline" surface="light">
              See my work
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
