import type { FC } from "react";
import { PROJECTS } from "../../portfolio-data";
import { useInViewOnce } from "../../hooks/use-in-view-once";
import type { PortfolioProject } from "../../types";
import { ProjectPanel } from "./ProjectPanel";

const LazyPanel: FC<{
  project: PortfolioProject;
  index: number;
  total: number;
  onOpen: () => void;
}> = ({ project, index, total, onOpen }) => {
  const [ref, inView] = useInViewOnce<HTMLDivElement>();

  return (
    <div ref={ref}>
      <ProjectPanel
        project={project}
        index={index}
        total={total}
        onOpen={onOpen}
        showPreview={inView}
      />
    </div>
  );
};

export const VerticalProjects: FC<{
  onOpen: (project: PortfolioProject) => void;
}> = ({ onOpen }) => (
  <div className="mt-12 space-y-20">
    {PROJECTS.map((project, index) => (
      <LazyPanel
        key={project.id}
        project={project}
        index={index}
        total={PROJECTS.length}
        onOpen={() => onOpen(project)}
      />
    ))}
  </div>
);
