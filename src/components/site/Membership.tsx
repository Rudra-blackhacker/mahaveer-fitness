import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionLabel } from "./shared";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    period: "/ month",
    tag: "Perfect for beginners",
    features: [
      "Full gym floor access",
      "Guided induction session",
      "Basic workout plan",
      "Locker & shower access",
    ],
  },
  {
    name: "Pro",
    price: "₹1,799",
    period: "/ month",
    tag: "Most Popular",
    featured: true,
    features: [
      "Everything in Starter",
      "Customized training plan",
      "Monthly body assessment",
      "Nutrition guidance",
      "Group class access",
    ],
  },
  {
    name: "Elite",
    price: "₹3,499",
    period: "/ month",
    tag: "Complete transformation",
    features: [
      "Everything in Pro",
      "Personal training sessions",
      "Personalised diet plan",
      "Weekly progress reviews",
      "Priority peak-hour slots",
    ],
  },
];

export function Membership() {
  return (
    <section id="membership" className="relative overflow-hidden py-24 sm:py-32">
      <div className="glow-orb -left-32 top-1/4 size-[28rem] bg-[color-mix(in_oklab,var(--primary)_22%,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Membership</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
            Simple plans. Serious results.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Indicative pricing — final rates confirmed at the gym. Ask about quarterly and annual
            savings.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div
                className={`hover-lift relative flex h-full flex-col rounded-[2rem] p-8 ${
                  p.featured
                    ? "bg-navy text-primary-foreground shadow-lift lg:scale-[1.04]"
                    : "border border-border bg-card shadow-soft"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-lime px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-lime-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p
                  className={`mt-1 text-sm ${p.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                >
                  {p.tag}
                </p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-4xl font-extrabold">{p.price}</span>
                  <span
                    className={`pb-1.5 text-sm ${p.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                  >
                    {p.period}
                  </span>
                </div>
                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${p.featured ? "text-lime" : "text-primary"}`}
                      />
                      <span className={p.featured ? "text-primary-foreground/85" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={p.featured ? "lime" : "hero"}
                  size="pill"
                  className="mt-8 w-full"
                >
                  <a href="#contact">Start Your Transformation</a>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}