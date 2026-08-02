import { useRef, useState } from "react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionLabel } from "./shared";
import beforeImg from "@/assets/gym-2.jpg";
import afterImg from "@/assets/gym-3.jpg";

export function Success() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <section id="transformations" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>Success Stories</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
              Every Transformation Starts With{" "}
              <span className="text-gradient">One Decision.</span>
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Not a shortcut. Not a 7-day miracle. Just coaching, effort and consistency stacked
              week after week — with someone tracking your progress alongside you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="pill">
                <a href="#contact">
                  Start Your Transformation <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Member transformation photos coming soon — the slider below is a placeholder.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              ref={ref}
              onMouseMove={(e) => e.buttons === 1 && move(e.clientX)}
              onClick={(e) => move(e.clientX)}
              onTouchMove={(e) => {
                const t = e.touches[0];
                if (t) move(t.clientX);
              }}
              className="relative aspect-4/3 cursor-ew-resize overflow-hidden rounded-[2.5rem] shadow-lift select-none"
            >
              <img
                src={afterImg}
                alt="After training placeholder"
                loading="lazy"
                width={1200}
                height={912}
                className="absolute inset-0 size-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${pos}%` }}
              >
                <img
                  src={beforeImg}
                  alt="Before training placeholder"
                  loading="lazy"
                  width={1200}
                  height={912}
                  className="absolute inset-0 h-full w-[var(--w)] max-w-none object-cover grayscale"
                  style={{ ["--w" as string]: ref.current?.offsetWidth + "px" }}
                />
              </div>
              <div
                className="absolute inset-y-0 w-0.5 bg-white/90"
                style={{ left: `${pos}%` }}
              >
                <span className="glass absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
                  <MoveHorizontal className="size-4" />
                </span>
              </div>
              <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-[0.7rem] font-semibold">
                Before
              </span>
              <span className="glass absolute top-4 right-4 rounded-full px-3 py-1 text-[0.7rem] font-semibold">
                After
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}