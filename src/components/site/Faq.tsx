import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, SectionLabel } from "./shared";

const faqs = [
  {
    q: "Can beginners join?",
    a: "Absolutely — most of our members started with zero gym experience. Your first week is guided: we teach the movements, set light loads and build from there.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes. Book a free trial session, train on the floor with a coach and decide afterwards. No card, no commitment.",
  },
  {
    q: "Do you provide personal training?",
    a: "Yes. One-on-one personal training is available with dedicated slots, weekly progress reviews and form correction on every lift.",
  },
  {
    q: "Can I get a customized diet plan?",
    a: "Yes. We build practical, home-cooked Indian meal plans around your goal, budget and routine — not restrictive crash diets.",
  },
  {
    q: "What membership options are available?",
    a: "Monthly, quarterly and annual memberships across Starter, Pro and Elite plans. Call us for current offers and family or student rates.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-extrabold">
            Answers before <span className="text-gradient">your first rep</span>.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Still unsure? Call us on {"+91 81005 71812"} — we'll talk it through, honestly.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="mb-3 overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}