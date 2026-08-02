import { Reveal, SectionLabel } from "./shared";

const steps = [
  { n: "01", title: "Book a Free Trial", copy: "Walk in, train once, feel the floor for yourself. No pressure, no card." },
  { n: "02", title: "Fitness Assessment", copy: "Body composition, mobility and strength baseline — measured, not guessed." },
  { n: "03", title: "Personalized Plan", copy: "Training split and nutrition mapped to your goal and your calendar." },
  { n: "04", title: "Train Consistently", copy: "Coaching, progress tracking and a community that notices when you skip." },
  { n: "05", title: "Achieve Your Goals", copy: "Stronger lifts, better shape, and habits that outlast the membership." },
];

export function Journey() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal className="max-w-2xl">
          <SectionLabel>Your Journey</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
            Five steps from <span className="text-gradient">thinking about it</span> to doing it.
          </h2>
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-0">
          <div className="absolute top-0 bottom-0 left-[0.4rem] w-px bg-border sm:left-1/2" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.05}>
              <div
                className={`relative mb-10 sm:w-1/2 ${
                  i % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12 sm:text-right"
                }`}
              >
                <span
                  className={`absolute top-6 -left-[1.85rem] size-3 rounded-full bg-[image:var(--gradient-brand)] ring-4 ring-background sm:top-8 ${
                    i % 2 ? "sm:-left-[0.4rem]" : "sm:right-[-0.4rem] sm:left-auto"
                  }`}
                />
                <div className="hover-lift rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-primary">
                    STEP {s.n}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}