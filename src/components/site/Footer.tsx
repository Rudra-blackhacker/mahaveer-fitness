import { Dumbbell, Instagram, Facebook, MapPin } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, MAPS_LINK } from "./shared";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-[image:var(--gradient-brand)] text-primary-foreground">
              <Dumbbell className="size-4" />
            </span>
            <span className="font-display text-lg font-extrabold">Mahaveer Fitness</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A premium training floor in Rajarhat built for strength, discipline and lasting
            transformation.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {[
              ["Programs", "#programs"],
              ["Membership", "#membership"],
              ["Transformations", "#transformations"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={l}>
                <a href={h} className="transition-colors hover:text-primary">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold">Connect</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Instagram className="size-4" /> Instagram
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Facebook className="size-4" /> Facebook
              </a>
            </li>
            <li>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <MapPin className="size-4" /> Google Maps
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold">Visit</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Manikhola, Gopalpur I, Narayanpur,
            <br />
            Rajarhat, Kolkata, WB 700136
            <br />
            <a href={PHONE_TEL} className="mt-2 inline-block hover:text-primary">
              {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Mahaveer Fitness. All rights reserved.
      </div>
    </footer>
  );
}