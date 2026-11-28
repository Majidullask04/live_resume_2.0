import { useEffect, type FC } from "react";
import { motion } from "motion/react";
import type { ProjectDetailsProps } from "../../types";

export const ProjectDetails: FC<ProjectDetailsProps> = ({
  title,
  category,
  description,
  subDescription,
  tags,
  href,
  repo,
  image,
  live,
  closeModal,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal]);

  return (
    <div
      className="fixed inset-0 z-50 flex h-full w-full items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-md"
      onClick={closeModal}
    >
      <motion.div
        onClick={(event) => event.stopPropagation()}
        className="glass-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
        >
          <img src="/assets/close.svg" className="h-5 w-5" alt="" />
        </button>

        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-storm to-indigo md:h-56">
          {image ? (
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover object-top opacity-60"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(122,87,219,0.4),transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(234,72,132,0.3),transparent_55%)]" />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                {category}
              </p>
              <p className="mt-2 text-3xl font-black text-white md:text-4xl">
                {title}
              </p>
            </div>
            <span className="hidden text-6xl font-black text-white/10 md:block">
              {title.slice(0, 1)}
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <p className="mb-5 text-neutral-400">{description}</p>
          <ul className="mb-6 space-y-3">
            {subDescription.map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm text-neutral-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-coral to-lavender" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                >
                  {tag.name}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost !px-4 !py-2 !text-sm"
                >
                  <span>Source</span>
                  <span aria-hidden>↗</span>
                </a>
              )}
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-4 !py-2 !text-sm"
              >
                <span>{live ? "Visit Live" : "Open Repo"}</span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
