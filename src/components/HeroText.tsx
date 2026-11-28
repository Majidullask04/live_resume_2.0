import type { CSSProperties, FC } from "react";
import { FlipWords } from "./FlipWords";
import { HERO } from "../portfolio-data";

const delay = (seconds: number): CSSProperties => ({
  animationDelay: `calc(var(--intro-delay) + ${seconds}s)`,
});

export const HeroText: FC = () => (
  <div className="z-10 mt-24 max-w-3xl text-center md:mt-32 md:text-left">
    <div className="hidden flex-col c-space md:flex">
      <div
        className="reveal mb-6 inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
        style={delay(0.05)}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-75" />
          <span className="relative h-2 w-2 rounded-full bg-mint" />
        </span>
        <span className="text-xs uppercase tracking-[0.25em] text-neutral-300">
          {HERO.availability}
        </span>
      </div>

      <h1
        className="reveal text-3xl font-light text-neutral-400"
        style={delay(0.12)}
      >
        Hi, I&apos;m {HERO.name}
      </h1>

      <p
        className="reveal mt-2 text-5xl font-bold leading-tight text-gradient lg:text-6xl"
        style={delay(0.19)}
      >
        {HERO.role} <br />
        crafting
      </p>

      <div className="reveal" style={delay(0.26)}>
        <FlipWords
          words={[...HERO.flipWords]}
          className="text-7xl font-black text-white lg:text-8xl"
        />
      </div>

      <p
        className="reveal text-3xl font-semibold text-neutral-300 lg:text-4xl"
        style={delay(0.33)}
      >
        web &amp; cloud products.
      </p>

      <div className="reveal mt-10 flex flex-wrap gap-4" style={delay(0.4)}>
        <a href="#contact" className="btn-primary">
          <span>Hire Me</span>
          <span aria-hidden>→</span>
        </a>
        <a href="#work" className="btn-ghost">
          <span>View My Work</span>
        </a>
      </div>
    </div>

    <div className="flex flex-col space-y-5 px-2 md:hidden">
      <div
        className="reveal inline-flex items-center gap-2 self-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5"
        style={delay(0.05)}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-75" />
          <span className="relative h-2 w-2 rounded-full bg-mint" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-300">
          {HERO.mobileAvailability}
        </span>
      </div>

      <p
        className="reveal text-3xl font-light text-neutral-400"
        style={delay(0.12)}
      >
        Hi, I&apos;m {HERO.firstName}
      </p>

      <p
        className="reveal text-4xl font-bold text-gradient"
        style={delay(0.19)}
      >
        {HERO.role}
      </p>

      <div className="reveal" style={delay(0.26)}>
        <FlipWords
          words={[...HERO.flipWords]}
          className="text-5xl font-bold text-white"
        />
      </div>

      <p
        className="reveal text-3xl font-semibold text-neutral-300"
        style={delay(0.33)}
      >
        web &amp; cloud apps.
      </p>

      <div
        className="reveal mt-4 flex flex-col items-center gap-3"
        style={delay(0.4)}
      >
        <a href="#contact" className="btn-primary w-full">
          <span>Hire Me</span>
          <span aria-hidden>→</span>
        </a>
        <a href="#work" className="btn-ghost w-full">
          <span>View My Work</span>
        </a>
      </div>
    </div>
  </div>
);
