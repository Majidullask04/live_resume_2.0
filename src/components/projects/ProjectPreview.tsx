import { type FC, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { formatCounter, padIndex } from "../../helpers/format";
import type { PortfolioProject } from "../../types";

const TILT_SPRING = { stiffness: 200, damping: 18 };
const TILT_RANGE = { x: [10, -10] as [number, number], y: [-14, 14] as [number, number] };

const BADGE =
  "rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] backdrop-blur-md";

interface ProjectPreviewProps {
  project: PortfolioProject;
  index: number;
  total: number;
  showPreview: boolean;
}

export const ProjectPreview: FC<ProjectPreviewProps> = ({
  project,
  index,
  total,
  showPreview,
}) => {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], TILT_RANGE.x),
    TILT_SPRING,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], TILT_RANGE.y),
    TILT_SPRING,
  );

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div className="order-1 lg:order-2 lg:col-span-7">
      <div style={{ perspective: "1400px" }} className="relative">
        <motion.div
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-midnight shadow-2xl shadow-black/50 md:aspect-[16/10]"
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-40`}
          />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-[10rem] font-black leading-none tracking-tighter text-white/10 md:text-[14rem]">
              {padIndex(index + 1)}
            </span>
          </div>

          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} homepage`}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-top"
            />
          ) : project.live && showPreview ? (
            <iframe
              src={project.href}
              title={project.title}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 select-none bg-transparent"
              style={{
                width: "180%",
                height: "180%",
                transform: "scale(0.555)",
                transformOrigin: "top left",
                border: 0,
                colorScheme: "normal",
              }}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                  {project.category}
                </span>
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/40">
                  Case Study
                </span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">
                  {project.tags.map((tag) => tag.name).join(" · ")}
                </p>
                <p className="mt-3 max-w-md text-2xl font-bold leading-tight text-white md:text-4xl">
                  {project.title}
                </p>
              </div>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_45%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.35),transparent_45%)]" />

          <div
            style={{ transform: "translateZ(70px)" }}
            className="pointer-events-none absolute left-5 right-5 top-5 flex items-center justify-between"
          >
            <span
              className={`${BADGE} inline-flex items-center gap-2 border-white/25 bg-black/50 text-white`}
            >
              {project.live && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-mint" />
                </span>
              )}
              {project.live ? "Live Preview" : "Project"}
            </span>
            <span className={`${BADGE} text-white/70`}>
              {formatCounter(index, total)}
            </span>
          </div>

          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ transform: "translateZ(80px)" }}
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs text-white backdrop-blur-md hover:border-white/40"
          >
            <span>{project.live ? "Open Site" : "Open Repo"}</span>
            <span aria-hidden>↗</span>
          </a>

          <div
            style={{ transform: "translateZ(50px)" }}
            className={`${BADGE} pointer-events-none absolute bottom-5 left-5 text-white/85`}
          >
            {project.title}
          </div>

          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
        </motion.div>
      </div>
    </div>
  );
};
