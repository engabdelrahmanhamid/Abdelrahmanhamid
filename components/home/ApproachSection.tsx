export default function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:grid-cols-2 sm:px-8 sm:py-20">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-accent-strong">
          MY APPROACH
        </p>
        <h2 id="approach-heading" className="mt-4 text-3xl font-black uppercase leading-tight sm:text-5xl">
          Services that combine clarity and results.
        </h2>
      </div>

      <div className="space-y-5">
        <article className="rounded-2xl border border-black/10 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent-strong">
            01
          </p>
          <h3 className="mt-2 text-xl font-black">Brand identity at the core of my approach</h3>
          <p className="mt-2 text-sm text-black/70">
            The website design reflects brand personality and aligns with business goals, not just aesthetics.
          </p>
        </article>
        <article className="rounded-2xl border border-black/10 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent-strong">
            02
          </p>
          <h3 className="mt-2 text-xl font-black">Custom websites, high-performing results</h3>
          <p className="mt-2 text-sm text-black/70">
            Responsive, fast, SEO-ready websites built for conversion and long-term scalability.
          </p>
        </article>
        <article className="rounded-2xl border border-black/10 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-accent-strong">
            03
          </p>
          <h3 className="mt-2 text-xl font-black">Event-oriented and campaign pages</h3>
          <p className="mt-2 text-sm text-black/70">
            Landing pages for offers, launches, services, and campaigns designed to convert quickly.
          </p>
        </article>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute -left-6 top-10 hidden h-24 w-24 rounded-2xl bg-black/5 sm:block float-soft" />
      <div aria-hidden="true" className="pointer-events-none absolute right-12 top-36 hidden h-20 w-20 rounded-full bg-accent/15 sm:block float-soft" />
    </section>
  );
}
