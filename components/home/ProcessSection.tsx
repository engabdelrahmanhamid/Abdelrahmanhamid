import Eyebrow from "@/components/ui/Eyebrow";

const steps = [
  {
    title: "Discover",
    description:
      "A short chat on WhatsApp or a call to understand your business, goals and timeline. You get a clear scope and a fixed quote.",
  },
  {
    title: "Design",
    description:
      "Page structure and visual design that reflect your brand. You review the design and we refine it together before any code is written.",
  },
  {
    title: "Build",
    description:
      "Responsive, fast, SEO-ready development, or full Salla / Zid store setup, with regular progress updates.",
  },
  {
    title: "Launch",
    description:
      "Testing on every device, going live, and setting up analytics so you can see how your website performs.",
  },
  {
    title: "Support",
    description: "Ongoing maintenance, updates and improvements after launch, whenever you need them.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2"
    >
      <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
        <Eyebrow>How I Work</Eyebrow>
        <h2 id="process-heading" className="mt-4 text-3xl font-black uppercase leading-tight sm:text-5xl">
          A clear process from first chat to launch.
        </h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-black/70 sm:text-base">
          Five simple steps, so you always know what&apos;s happening, what&apos;s next, and when your website goes live.
        </p>
      </div>

      <ol className="space-y-5">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
          >
            <p className="text-xs font-bold tracking-[0.15em] text-accent-strong">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-xl font-black sm:text-2xl">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-black/70">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
