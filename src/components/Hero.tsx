import { lazy, Suspense, type FC } from "react";
import { HeroText } from "./HeroText";
import { ParallaxBackground } from "./ParallaxBackground";
import { goToAnchor } from "../helpers/scroll";
import { useDeferred3D } from "../hooks/use-deferred-3d";

const HeroScene = lazy(() =>
  import("./HeroScene").then((module) => ({ default: module.HeroScene })),
);

export const Hero: FC = () => {
  const showScene = useDeferred3D();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-start justify-center overflow-hidden md:items-start md:justify-start"
    >
      <HeroText />
      <ParallaxBackground />
      {showScene && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}

      <a
        href="#about"
        onClick={(event) => {
          event.preventDefault();
          goToAnchor("#about");
        }}
        className="reveal absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-neutral-400 transition-colors hover:text-white md:flex"
        style={{ animationDelay: "calc(var(--intro-delay) + 1.2s)" }}
        aria-label="Scroll down"
      >
        <span>Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/10">
          <span className="scroll-hint-sweep absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-coral to-transparent" />
        </span>
      </a>
    </section>
  );
};
