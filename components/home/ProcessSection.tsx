import Eyebrow from "@/components/ui/Eyebrow";
import type { Dictionary } from "@/lib/i18n";

export default function ProcessSection({ copy }: { copy: Dictionary["process"] }) {
  const steps = copy.steps;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2"
    >
      <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 id="process-heading" className="mt-4 text-3xl font-black uppercase leading-tight sm:text-5xl">
          {copy.title}
        </h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-black/70 sm:text-base">
          {copy.intro}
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
