import { MapPin, Phone, MessageCircle, Navigation, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionLabel, PHONE_DISPLAY, PHONE_TEL, WHATSAPP, MAPS_LINK, MAPS_QUERY } from "./shared";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>Visit Us</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
              Come see the floor. Train free.
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Drop in, meet the coaches and take a free trial session. We'll show you exactly how
              your first month would look.
            </p>

            <div className="mt-9 space-y-4">
              <InfoRow icon={MapPin} title="Mahaveer Fitness">
                Manikhola, Gopalpur I, Narayanpur,
                <br />
                Rajarhat, Kolkata, West Bengal 700136
              </InfoRow>
              <InfoRow icon={Phone} title="Phone">
                <a href={PHONE_TEL} className="hover:text-primary">
                  {PHONE_DISPLAY}
                </a>
              </InfoRow>
              <InfoRow icon={Clock} title="Open daily">
                Early morning &amp; evening batches — call for current timings
              </InfoRow>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="pill">
                <a href={PHONE_TEL}>
                  <Phone className="size-4" /> Call Now
                </a>
              </Button>
              <Button asChild variant="lime" size="pill">
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="glass" size="pill">
                <a href={MAPS_LINK} target="_blank" rel="noreferrer">
                  <Navigation className="size-4" /> Get Directions
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2.5rem] border border-border shadow-lift">
              <iframe
                title="Mahaveer Fitness location map"
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[26rem] w-full border-0 lg:h-full lg:min-h-[30rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
        <Icon className="size-4" />
      </span>
      <div>
        <div className="font-display text-sm font-bold">{title}</div>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}