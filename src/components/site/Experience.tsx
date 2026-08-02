import { Reveal, SectionLabel, Counter } from "./shared";
import gym1 from "@/assets/gym-1.jpg";
import gym2 from "@/assets/gym-2.jpg";
import gym3 from "@/assets/gym-3.jpg";

export function Experience() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <SectionLabel>The Experience</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
            A floor that makes you want to come back.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Bright, spotless, well-ventilated and genuinely welcoming. Music that lifts the room,
            trainers who know your name, and equipment that is ready when you are.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:row-span-2">
            <figure className="hover-lift relative h-full overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={gym1}
                alt="Modern equipment on the Mahaveer Fitness floor"
                loading="lazy"
                width={1200}
                height={1504}
                className="h-full min-h-[22rem] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <figcaption className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-semibold">
                Premium equipment, maintained daily
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-2">
            <figure className="hover-lift relative overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={gym2}
                alt="Trainer coaching a member through correct form"
                loading="lazy"
                width={1200}
                height={912}
                className="h-[16rem] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <figcaption className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-semibold">
                Form-first coaching
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.14}>
            <figure className="hover-lift relative overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={gym3}
                alt="Group functional training session"
                loading="lazy"
                width={1200}
                height={912}
                className="h-[14rem] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid h-full grid-cols-2 gap-4">
              {[
                { v: <Counter to={100} suffix="%" />, l: "Sanitised gear" },
                { v: <Counter to={15} suffix="+" />, l: "Hours open daily" },
                { v: <Counter to={8} />, l: "Program tracks" },
                { v: <Counter to={1} suffix=":1" />, l: "PT available" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center rounded-3xl border border-border bg-card p-5 shadow-soft"
                >
                  <span className="font-display text-2xl font-extrabold text-gradient">{s.v}</span>
                  <span className="mt-1 text-xs text-muted-foreground">{s.l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}