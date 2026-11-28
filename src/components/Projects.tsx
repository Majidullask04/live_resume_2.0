import { useState, type FC } from "react";
import { PROJECTS } from "../portfolio-data";
import { useMediaQuery } from "../hooks/use-media-query";
import { padIndex } from "../helpers/format";
import type { PortfolioProject } from "../types";
import { SectionHeader } from "./SectionHeader";
import { PinnedShowcase } from "./projects/PinnedShowcase";
import { ProjectDetails } from "./projects/ProjectDetails";
import { VerticalProjects } from "./projects/VerticalProjects";

export const Projects: FC = () => {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const [active, setActive] = useState<PortfolioProject | null>(null);

  return (
    <section id="work" className="relative">
      <div className="c-space pt-24 md:pt-32">
        <SectionHeader
          eyebrow={`Selected Work · ${padIndex(PROJECTS.length)}`}
          title={
            <>
              Projects that{" "}
              <span className="text-gradient">shipped &amp; scaled.</span>
            </>
          }
          hint={["Scroll", "Pinned"]}
        />
      </div>

      {isMobile ? (
        <div className="c-space">
          <VerticalProjects onOpen={setActive} />
        </div>
      ) : (
        <PinnedShowcase onOpen={setActive} />
      )}

      {active && (
        <ProjectDetails {...active} closeModal={() => setActive(null)} />
      )}
    </section>
  );
};
