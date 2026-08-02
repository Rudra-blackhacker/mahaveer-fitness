import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, PHONE_TEL, PHONE_DISPLAY } from "./shared";

export function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-navy px-6 py-20 text-center text-primary-foreground sm:px-12">
          <div className="glow-orb -top-20 left-1/4 size-[26rem] animate-float bg-[color-mix(in_oklab,var(--primary)_60%,transparent)]" />
          <div className="glow-orb -bottom-24 right-1/4 size-[22rem] animate-float bg-[color-mix(in_oklab,var(--cyan)_35%,transparent)] [animation-delay:-6s]" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold sm:text-6xl">
              Your Future Starts With Today's Decision.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-primary-foreground/75">
              Join a fitness community that helps you become stronger, healthier and more
              confident.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button asChild variant="lime" size="pill">
                <a href="#contact">
                  Start Your Transformation <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild variant="glass" size="pill" className="glass-dark text-primary-foreground">
                <a href={PHONE_TEL}>
                  <Phone className="size-4" /> {PHONE_DISPLAY}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}