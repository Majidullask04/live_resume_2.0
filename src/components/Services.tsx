import { useRef, type FC } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Cloud, Code2, GitBranch, ShieldCheck } from "lucide-react";
import { revealProps } from "../animations/scroll-animations";
import { formatCounter, padIndex } from "../helpers/format";
import { SERVICES } from "../portfolio-data";
import type { ServiceIcon, ServiceItem } from "../types";
import { SectionHeader } from "./SectionHeader";

const SERVICE_ACCENTS = [
  "from-coral via-fuchsia to-royal",
  "from-aqua via-mint to-royal",
  "from-lavender via-fuchsia to-coral",
  "from-sand via-coral to-fuchsia",
];

const STACK_OFFSET_REM = 1.25;
const STACK_SCALE_STEP = 0.04;

const ServiceIconMark: FC<{ icon: ServiceIcon }> = ({ icon }) => {
  const props = { className: "h-8 w-8 md:h-9 md:w-9", strokeWidth: 1.6 };
  if (icon === "cloud") return <Cloud {...props} />;
  if (icon === "shield") return <ShieldCheck {...props} />;
  if (icon === "git") return <GitBranch {...props} />;
  return <Code2 {...props} />;
};

const ServiceBullets: FC<{ bullets: string[] }> = ({ bullets }) => (
  <ul className="space-y-3">
    <li className="mb-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
      What&apos;s included
    </li>
    {bullets.map((bullet, index) => (
      <motion.li
        key={bullet}
        initial={{ opacity: 0, x: 10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="flex items-start gap-3 text-sm text-white/85 md:text-base"
      >
        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        <span>{bullet}</span>
      </motion.li>
    ))}
  </ul>
);

const ServiceCta: FC = () => (
  <a href="#contact" className="group inline-flex items-center gap-4 text-white">
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary transition-transform duration-300 group-hover:scale-110">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 -rotate-45"
        aria-hidden
      >
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </span>
    <span className="text-base font-medium tracking-tight md:text-lg">
      Start this project
    </span>
  </a>
);

const ServiceCard: FC<{
  service: ServiceItem;
  index: number;
  total: number;
}> = ({ service, index, total }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (total - index) * STACK_SCALE_STEP],
  );
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.7]);

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `calc(8rem + ${index * STACK_OFFSET_REM}rem)` }}
    >
      <motion.article
        style={{ scale, opacity }}
        className="relative h-[80vh] overflow-hidden rounded-3xl border border-white/10 bg-midnight md:h-[78vh]"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br opacity-30 ${
            SERVICE_ACCENTS[index % SERVICE_ACCENTS.length]
          }`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.10),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(0,0,0,0.5),transparent_45%)]" />

        <div className="relative grid h-full grid-cols-1 gap-8 p-8 md:p-12 lg:grid-cols-12 lg:p-16">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-4">
                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-white/60">
                  Service {formatCounter(index, total)}
                </span>
                <span className="block h-px w-12 bg-white/30" />
              </div>

              <h3 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
                {service.title}
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                {service.description}
              </p>
            </div>

            <div className="mt-8">
              <ServiceCta />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="relative flex items-start justify-end">
              <span className="text-[7rem] font-black leading-none tracking-tighter text-white/10 md:text-[10rem]">
                {padIndex(index + 1)}
              </span>
              <div className="absolute right-0 top-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white/90 backdrop-blur-md md:h-20 md:w-20">
                <ServiceIconMark icon={service.icon} />
              </div>
            </div>

            <ServiceBullets bullets={service.bullets} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      </motion.article>
    </div>
  );
};

const ServicesCtaCard: FC = () => (
  <motion.div
    {...revealProps()}
    className="glass gradient-border relative z-10 mt-24 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10"
  >
    <div>
      <p className="text-eyebrow mb-2">Have a different idea?</p>
      <h3 className="text-2xl font-bold md:text-3xl">
        Let&apos;s scope it together.
      </h3>
      <p className="mt-2 max-w-xl text-neutral-400">
        Send me a brief and I&apos;ll reply within 24 hours with a realistic plan,
        timeline and scope.
      </p>
    </div>
    <a href="#contact" className="btn-primary">
      <span>Start a conversation</span>
      <span aria-hidden>→</span>
    </a>
  </motion.div>
);

export const Services: FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const auroraY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const auroraOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 0.7, 0.3],
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="c-space section-spacing relative overflow-visible"
    >
      <motion.div
        aria-hidden
        style={{ y: auroraY, opacity: auroraOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-10 top-10 h-80 w-80 rounded-full bg-lavender/20 blur-[140px]" />
        <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-aqua/15 blur-[140px]" />
      </motion.div>

      <SectionHeader
        className="mb-12"
        eyebrow={`Services · ${padIndex(SERVICES.length)}`}
        title={
          <>
            What I can build for you,{" "}
            <span className="text-gradient">end-to-end.</span>
          </>
        }
        hint={["Scroll", "Stack"]}
      />

      <div className="relative space-y-6 md:space-y-8">
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            total={SERVICES.length}
          />
        ))}
      </div>

      <ServicesCtaCard />
    </section>
  );
};
