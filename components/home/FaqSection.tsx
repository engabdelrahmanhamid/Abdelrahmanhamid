import type { Dictionary } from "@/lib/i18n";

export default function FaqSection({ copy }: { copy: Dictionary["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
      <h2 id="faq-heading" className="text-3xl font-black uppercase sm:text-5xl">
        {copy.title}
      </h2>
      <div className="mt-8 divide-y divide-black/15 border-y border-black/15">
        {copy.items.map(({ question, answer }) => (
          <details key={question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden justify-between gap-4 text-sm font-semibold sm:text-base">
              {question}
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/20 text-lg transition group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-black/70">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
