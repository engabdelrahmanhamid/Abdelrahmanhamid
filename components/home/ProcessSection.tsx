import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

/** Five-step timeline: horizontal on desktop, vertical (line on the start side) on smaller screens. */
export default function ProcessSection({ copy }: { copy: Dictionary["process"] }) {
  return (
    <Section id="process" labelledBy="process-heading" tone="mist">
      <SectionHeading id="process-heading" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <ol className="relative mt-12 grid gap-8 sm:mt-16 lg:grid-cols-5 lg:gap-6">
        {/* Connecting line: vertical through the step numbers on mobile, horizontal on desktop. */}
        <span
          aria-hidden="true"
          className="absolute bottom-6 start-5 top-6 w-px bg-black/15 lg:inset-x-0 lg:bottom-auto lg:top-5 lg:h-px lg:w-auto"
        />

        {copy.steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-5 lg:flex-col lg:gap-0">
            <span
              aria-hidden="true"
              className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-mist font-display text-sm font-black text-accent-strong"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="pt-1.5 lg:mt-6 lg:pt-0 lg:pe-4">
              <h3 className="text-xl font-black sm:text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-black/65 sm:text-base sm:leading-7">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
