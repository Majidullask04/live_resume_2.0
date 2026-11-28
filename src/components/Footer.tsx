import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { CONTACT, HERO, SOCIALS } from "../portfolio-data";

export const Footer: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer ref={ref} className="c-space relative overflow-hidden pb-8 pt-16">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ originX: 0 }}
        className="h-px w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10">
        <div className="absolute bottom-[-50%] left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full bg-royal/10 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
      >
        <div>
          <div className="flex items-center gap-2 text-base font-semibold tracking-tight text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-royal to-coral text-sm font-black text-white">
              {HERO.name.charAt(0)}
            </span>
            <span>{HERO.name}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-neutral-400">
            Building resilient products and secure cloud platforms. Reach out at{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-white transition-colors hover:text-coral"
            >
              {CONTACT.email}
            </a>
          </p>
          <p className="mt-2 max-w-sm text-xs text-neutral-500">
            Astronaut model by{" "}
            <a
              href="https://sketchfab.com/3d-models/tenhun-falling-spaceman-fan-art-d7c92b5cae9647eabcc365ce8b4d2473"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-neutral-300"
            >
              Sketchfab
            </a>
            .
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex gap-3">
            {SOCIALS.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors hover:border-white/30 hover:bg-white/[0.1]"
              >
                <img
                  src={social.icon}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-4 w-4"
                />
              </motion.a>
            ))}
            <motion.a
              href={CONTACT.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.3 + SOCIALS.length * 0.08,
              }}
              className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs font-medium text-neutral-300 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
            >
              Resume <span aria-hidden>↗</span>
            </motion.a>
          </div>
          <div className="flex gap-3 text-sm text-neutral-500">
            <span>
              © {new Date().getFullYear()} {HERO.name}
            </span>
            <span>·</span>
            <span>All rights reserved.</span>
          </div>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 select-none text-center text-[20vw] font-black leading-none text-white/[0.03] md:text-[14rem]"
      >
        MAJID
      </motion.p>
    </footer>
  );
};
