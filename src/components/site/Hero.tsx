import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "./shared";
import heroImage from "@/assets/hero.jpg";

const trust = [
  { icon: ShieldCheck, label: "Expert Trainers" },
  { icon: Sparkles, label: "Premium Equipment" },
  { icon: Users, label: "Supportive Community" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <div className="glow-orb -top-24 -left-24 size-[32rem] animate-float bg-[color-mix(in_oklab,var(--primary)_28%,transparent)]" />
      <div className="glow-orb top-40 right-0 size-[26rem] animate-float bg-[color-mix(in_oklab,var(--cyan)_35%,transparent)] [animation-delay:-4s]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-tight"
          >
            <span className="size-2 rounded-full bg-lime" />
            Now training in Narayanpur, Rajarhat
          </motion.div>

          <h1 className="mt-6 font-display text-[2.85rem] leading-[0.98] font-extrabold sm:text-6xl lg:text-[4.4rem]">
            {["Build Strength.", "Build Confidence.", "Build Your Best Self."].map((line, i) => (
              <motion.span
                key={line}
                className={`block ${i === 2 ? "text-gradient" : ""}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted-foreground"
          >
            Modern equipment, expert guidance, and a motivating community to help you achieve
            lasting fitness results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="hero" size="pill">
              <a href="#contact">
                Book Your Free Trial <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="glass" size="pill">
              <a href="#programs">Explore Programs</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6"
          >
            <Stat value={<Counter to={12} suffix="+" />} label="Training programs" />
            <Stat value={<Counter to={4.8} decimals={1} />} label="Member rating" />
            <Stat value={<Counter to={7} suffix="AM" />} label="Doors open daily" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-lift">
            <img
              src={heroImage}
              alt="Member strength training at Mahaveer Fitness"
              width={1600}
              height={1200}
              className="h-[26rem] w-full object-cover sm:h-[34rem]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,color-mix(in_oklab,var(--navy)_55%,transparent))]" />
          </div>

          <div className="absolute inset-x-2 -bottom-6 flex flex-nowrap justify-center gap-2">
            {trust.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 + i * 0.12 }}
                className="glass flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[0.7rem] font-semibold whitespace-nowrap"
              >
                <t.icon className="size-3.5 text-primary" />
                {t.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}