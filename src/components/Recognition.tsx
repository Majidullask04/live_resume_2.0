import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { twMerge } from "tailwind-merge";
import { Marquee } from "./Marquee";
import { RECOGNITION } from "../portfolio-data";
import type { RecognitionItem } from "../types";

const firstRow = RECOGNITION.slice(0, RECOGNITION.length / 2);
const secondRow = RECOGNITION.slice(RECOGNITION.length / 2);

const RecognitionCard: FC<RecognitionItem> = ({
  name,
  role,
  body,
  initials,
  accent,
  status,
}) => (
  <figure className="relative flex h-full min-h-[260px] w-80 cursor-default flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-storm/60 to-indigo/40 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-white/30">
    <div className="flex flex-row items-center gap-3">
      <div
        className={twMerge(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-lg",
          accent,
        )}
        aria-hidden
      >
        {initials}
      </div>
      <div className="flex min-w-0 flex-col">
        <figcaption className="line-clamp-2 text-sm font-semibold leading-snug text-white">
          {name}
        </figcaption>
        <p className="mt-0.5 truncate text-xs font-medium text-white/50">
          {role}
        </p>
      </div>
    </div>

    <div className="mt-4 flex items-center gap-2">
      <span className="rounded-full border border-coral/40 bg-coral/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-coral">
        {status}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
    </div>

    <blockquote className="mt-4 text-sm leading-relaxed text-neutral-300">
      {body}
    </blockquote>
  </figure>
);

export const Recognition: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="testimonials"
      className="c-space section-spacing relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-72 w-[60%] -translate-x-1/2 rounded-full bg-lavender/10 blur-[140px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-eyebrow"
      >
        Recognition
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-heading mt-3 max-w-3xl"
      >
        Credentials and{" "}
        <span className="text-gradient">recognition.</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative mt-12 flex w-full flex-col items-center justify-center gap-4 overflow-hidden"
      >
        <Marquee pauseOnHover className="[--duration:32s] [--gap:1rem]">
          {firstRow.map((item) => (
            <RecognitionCard key={item.name} {...item} />
          ))}
        </Marquee>
        <Marquee
          reverse
          pauseOnHover
          className="[--duration:38s] [--gap:1rem]"
        >
          {secondRow.map((item) => (
            <RecognitionCard key={item.name} {...item} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-primary to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-primary to-transparent" />
      </motion.div>
    </section>
  );
};
