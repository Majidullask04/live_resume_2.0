import type { FC } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useDeferredLayers } from "../hooks/use-deferred-3d";

export const ParallaxBackground: FC = () => {
  const withLayers = useDeferredLayers();
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { damping: 50 });
  const mountain3Y = useTransform(x, [0, 0.5], ["0%", "70%"]);
  const planetsX = useTransform(x, [0, 0.5], ["0%", "-20%"]);
  const mountain2Y = useTransform(x, [0, 0.5], ["0%", "30%"]);

  return (
    <section className="absolute inset-0 bg-black/40" aria-hidden="true">
      <div className="relative h-screen overflow-y-hidden">
        <div className="absolute inset-0 -z-50">
          <img
            src="/assets/sky.webp"
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-bottom"
          />
        </div>

        {!withLayers && (
          <div className="absolute inset-0 -z-40 bg-gradient-to-b from-transparent via-primary/30 to-primary" />
        )}

        {withLayers && (
          <>
            <motion.div
              className="absolute inset-0 -z-40"
              style={{ y: mountain3Y }}
            >
              <img
                src="/assets/mountain-3.webp"
                alt=""
                className="h-full w-full object-cover object-bottom"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 -z-30"
              style={{ x: planetsX }}
            >
              <img
                src="/assets/planets.webp"
                alt=""
                className="h-full w-full object-cover object-bottom"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 -z-20"
              style={{ y: mountain2Y }}
            >
              <img
                src="/assets/mountain-2.webp"
                alt=""
                className="h-full w-full object-cover object-bottom"
              />
            </motion.div>

            <div className="absolute inset-0 -z-10">
              <img
                src="/assets/mountain-1.webp"
                alt=""
                className="h-full w-full object-cover object-bottom"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
};
