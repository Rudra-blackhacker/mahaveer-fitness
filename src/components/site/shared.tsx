import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export const PHONE_DISPLAY = "+91 81005 71812";
export const PHONE_TEL = "tel:+918100571812";
export const WHATSAPP = "https://wa.me/918100571812";
export const MAPS_QUERY =
  "Mahaveer+Fitness,+Manikhola,+Gopalpur+I,+Narayanpur,+Rajarhat,+Kolkata,+West+Bengal+700136";
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-[image:var(--gradient-lime)]" />
      {children}
    </span>
  );
}

export function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useMotionValue(0);
  const spring = useSpring(value, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) ref.current.textContent = latest.toFixed(decimals) + suffix;
    });
  }, [spring, suffix, decimals]);

  return <span ref={ref}>{(0).toFixed(decimals) + suffix}</span>;
}