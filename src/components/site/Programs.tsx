import { ArrowUpRight, Flame, Timer, HeartPulse, Activity, Weight, Trophy, User, Sparkles } from "lucide-react";
import { Reveal, SectionLabel } from "./shared";

const programs = [
  { icon: Weight, name: "Strength Training", copy: "Progressive barbell work that builds real, measurable power." },
  { icon: Flame, name: "Weight Loss", copy: "Calorie-smart training paired with sustainable nutrition." },
  { icon: Trophy, name: "Muscle Building", copy: "Hypertrophy blocks engineered for visible size and shape." },
  { icon: Activity, name: "Functional Fitness", copy: "Move better outside the gym — stronger, mobile, injury-free." },
  { icon: Timer, name: "HIIT", copy: "Short, brutal, effective sessions for busy schedules." },
  { icon: HeartPulse, name: "Cardio", copy: "Conditioning that builds stamina without killing your knees." },
  { icon: User, name: "Personal Training", copy: "One-on-one coaching with weekly accountability check-ins." },
  { icon: Sparkles, name: "General Fitness", copy: "Feel lighter, sleep better, and get your energy back." },
];

export function Programs() {
  return (
    <section id="programs" className="relative overflow-hidden py-24 sm:py-32">
      <div className="glow-orb top-1/3 -right-32 size-[30rem] bg-[color-mix(in_oklab,var(--lime)_28%,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <SectionLabel>Training Programs</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
              Pick your path. We'll build the plan.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Every programme starts with an assessment, so your first session is already tailored to
            your body and your goal.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.07}>
              <a
                href="#contact"
                className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="absolute inset-x-0 -top-24 h-40 bg-[image:var(--gradient-glow)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl bg-navy text-primary-foreground">
                    <p.icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <h3 className="relative mt-6 font-display text-lg font-bold">{p.name}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.copy}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}