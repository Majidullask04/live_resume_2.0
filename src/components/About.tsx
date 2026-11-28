import { useRef, type FC } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { fadeInUp } from "../animations/scroll-animations";
import { Marquee } from "./Marquee";
import { SectionHeader } from "./SectionHeader";
import {
  ABOUT_PARAGRAPHS,
  HERO,
  SKILL_CHIPS,
  STATS,
} from "../portfolio-data";
import type { Stat } from "../types";

const SKILL_CHIP_CLASS =
  "whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/[0.08] md:text-base";

const AboutBio: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.7 }}
      className="glass gradient-border p-8 md:p-10 lg:col-span-7"
    >
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">
        Who I Am
      </p>
      <h3 className="mb-4 text-2xl font-bold md:text-3xl">
        {HERO.name} · {HERO.location}
      </h3>
      <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
        {ABOUT_PARAGRAPHS[0]}
      </p>
      <p className="mt-4 leading-relaxed text-neutral-400">
        {ABOUT_PARAGRAPHS[1]}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className="btn-primary">
          <span>Start a project</span>
          <span aria-hidden>→</span>
        </a>
        <a href="#work" className="btn-ghost">
          <span>See past work</span>
        </a>
      </div>
    </motion.div>
  );
};

const AboutStatCard: FC<Stat & { index: number }> = ({
  value,
  label,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="glass gradient-border p-6 md:p-7"
    >
      <p className="text-4xl font-extrabold text-gradient md:text-5xl">
        {value}
      </p>
      <p className="mt-2 text-sm text-neutral-400 md:text-base">{label}</p>
    </motion.div>
  );
};

const SkillsMarquee: FC = () => (
  <div className="mt-16">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-6 flex items-center justify-between"
    >
      <p className="text-eyebrow">My Toolkit</p>
      <div className="ml-6 h-px flex-1 bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
    </motion.div>

    <div className="relative overflow-hidden">
      <Marquee
        className="[--duration:35s] [--gap:1rem]"
        pauseOnHover
      >
        {SKILL_CHIPS.map((skill) => (
          <span key={skill} className={SKILL_CHIP_CLASS}>
            {skill}
          </span>
        ))}
      </Marquee>

      <Marquee
        reverse
        className="mt-3 [--duration:40s] [--gap:1rem]"
        pauseOnHover
      >
        {[...SKILL_CHIPS].reverse().map((skill) => (
          <span key={`reverse-${skill}`} className={SKILL_CHIP_CLASS}>
            {skill}
          </span>
        ))}
      </Marquee>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-primary to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-primary to-transparent" />
    </div>
  </div>
);

export const About: FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const auroraY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const auroraOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.2, 0.6, 0.2],
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="c-space section-spacing relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={{ y: auroraY, opacity: auroraOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-royal/30 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-coral/20 blur-[140px]" />
      </motion.div>

      <SectionHeader
        eyebrow="About"
        title={
          <>
            Engineering products that{" "}
            <span className="text-gradient">people actually use.</span>
          </>
        }
      />

      <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <AboutBio />
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {STATS.map((stat, index) => (
            <AboutStatCard key={stat.label} {...stat} index={index} />
          ))}
        </div>
      </div>

      <SkillsMarquee />
    </section>
  );
};
