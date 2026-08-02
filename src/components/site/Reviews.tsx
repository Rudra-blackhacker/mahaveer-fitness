import { Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionLabel, MAPS_LINK } from "./shared";

const highlights = [
  "Coaching quality",
  "Cleanliness",
  "Equipment",
  "Friendly staff",
  "Value for money",
  "Ambience",
];

export function Reviews() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-soft">
            <div className="grid gap-8 p-8 sm:grid-cols-[auto_1fr] sm:p-12">
              <div className="sm:border-r sm:border-border sm:pr-10">
                <SectionLabel>Google Reviews</SectionLabel>
                <div className="mt-5 font-display text-6xl font-extrabold">4.8</div>
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-ember text-ember" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Based on verified Google reviews
                  <br />
                  <span className="text-xs">Rating and count shown as placeholders</span>
                </p>
                <Button asChild variant="glass" size="pill-sm" className="mt-6">
                  <a href={MAPS_LINK} target="_blank" rel="noreferrer">
                    Read on Google <ExternalLink className="size-3.5" />
                  </a>
                </Button>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold">What members mention most</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We don't publish invented testimonials. These are the themes we hear on the floor
                  every week — verify them yourself on Google, or better, on your free trial.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {["5★", "4★", "3★"].map((s, i) => (
                    <div key={s} className="rounded-2xl bg-secondary p-4">
                      <div className="font-display text-sm font-bold">{s}</div>
                      <div className="mt-2 h-1.5 rounded-full bg-border">
                        <div
                          className="h-full rounded-full bg-[image:var(--gradient-brand)]"
                          style={{ width: ["86%", "11%", "3%"][i] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}