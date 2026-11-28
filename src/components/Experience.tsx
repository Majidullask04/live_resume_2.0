import { useEffect, useRef, useState, type FC } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { EXPERIENCES } from "../portfolio-data";
import type { ExperienceItem } from "../types";

const TimelineItem: FC<{ item: ExperienceItem; index: number }> = ({
  item,
  index,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(itemRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.05, ease: "easeOut" }}
      className="flex justify-start pt-10 md:gap-10 md:pt-40"
    >
      <div className="sticky top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
        <div className="absolute -left-[15px] flex h-10 w-10 items-center justify-center rounded-full bg-midnight">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
            className="h-4 w-4 rounded-full border border-white/20 bg-gradient-to-br from-coral to-lavender p-2 shadow-lg shadow-coral/30"
          />
        </div>
        <div className="hidden flex-col gap-2 text-xl font-bold text-neutral-300 md:flex md:pl-20 md:text-4xl">
          <h3 className="text-gradient">{item.date}</h3>
          <h3 className="text-2xl text-white md:text-3xl">{item.title}</h3>
          <h3 className="text-xl text-neutral-500 md:text-2xl">{item.job}</h3>
        </div>
      </div>
      <div className="relative w-full pl-20 pr-4 md:pl-4">
        <div className="mb-4 block text-left text-2xl font-bold text-neutral-300 md:hidden">
          <h3 className="mb-1 text-base text-gradient">{item.date}</h3>
          <h3 className="text-xl">{item.title}</h3>
          <h3 className="text-base text-neutral-500">{item.job}</h3>
        </div>
        <div className="space-y-3">
          {item.contents.map((content, contentIndex) => (
            <motion.p
              key={contentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.05 + 0.25 + contentIndex * 0.08,
              }}
              className="flex gap-3 font-normal text-neutral-400"
            >
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-coral" />
              <span>{content}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Experience: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="c-space section-spacing relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-aqua/10 blur-[140px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-eyebrow"
      >
        Experience
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-heading mt-3 max-w-3xl"
      >
        A track record of{" "}
        <span className="text-gradient">shipping &amp; leading.</span>
      </motion.h2>

      <div ref={ref} className="relative mt-8 pb-20">
        {EXPERIENCES.map((item, index) => (
          <TimelineItem key={`${item.title}-${index}`} item={item} index={index} />
        ))}
        <div
          style={{ height: `${height}px` }}
          className="absolute left-1 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-1"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-coral from-[0%] via-lavender/50 via-[10%] to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
