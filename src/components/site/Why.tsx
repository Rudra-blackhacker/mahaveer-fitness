import {
  Award,
  ClipboardList,
  Apple,
  Dumbbell,
  HeartHandshake,
  Clock,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SectionLabel } from "./shared";

const features = [
  { icon: Award, title: "Certified Trainers", copy: "Coaches who correct your form before they add your weight." },
  { icon: ClipboardList, title: "Customized Plans", copy: "A programme built around your body, schedule and goal." },
  { icon: Apple, title: "Nutrition Guidance", copy: "Practical Indian meal plans you can actually stick to." },
  { icon: Dumbbell, title: "Latest Equipment", copy: "Strength, functional and cardio machines kept in top condition." },
  { icon: HeartHandshake, title: "Friendly Community", copy: "Zero judgement. Everyone here started somewhere." },
  { icon: Clock, title: "Flexible Timings", copy: "Early mornings to late evenings — train when it suits you." },
  { icon: Eye, title: "Personal Attention", copy: "Small floor ratios so you are never left guessing." },
  { icon: ShieldCheck, title: "Safe Environment", copy: "Clean floors, sanitised gear and spotters when you need them." },
];

export function Why() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <SectionLabel>Why Mahaveer</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
            A gym built for people who are <span className="text-gradient">done starting over</span>
            .
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything here is designed for one outcome — consistency. Better coaching, better
            equipment, better energy, so showing up stops feeling like a decision.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.08}>
              <div className="hover-lift group h-full rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-[image:var(--gradient-brand)] group-hover:text-primary-foreground">
                  <f.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}