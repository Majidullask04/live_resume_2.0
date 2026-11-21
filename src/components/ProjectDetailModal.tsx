import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data';
import { ModalDialog } from './ModalDialog';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <ModalDialog open={isOpen} onClose={onClose} labelledBy="project-title">
      <header className="modal__header">
        <div>
          <h2 id="project-title">{project.title}</h2>
          <p className="modal__meta">{project.category} / {project.id}</p>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close project details">
          <X size={18} />
        </button>
      </header>

      <div className="project-detail">
        <section>
          <h3>Overview</h3>
          <p>{project.description}</p>
          {project.architectureSummary && <p>{project.architectureSummary}</p>}
          {project.highlights && (
            <ul className="detail-list">
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          )}
        </section>

        {project.architectureFlow && project.architectureFlow.length > 0 && (
          <section>
            <h3>Architecture and delivery pipeline</h3>
            <ol className="detail-list">
              {project.architectureFlow.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
        )}

        {project.securityControls && project.securityControls.length > 0 && (
          <section>
            <h3>Security controls</h3>
            <ul className="inline-list">
              {project.securityControls.map((control) => <li key={control}>{control}</li>)}
            </ul>
          </section>
        )}

        {project.metrics && project.metrics.length > 0 && (
          <section>
            <h3>Reported project measures</h3>
            <dl className="measure-list">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.challenges && (
          <section>
            <h3>Engineering challenge</h3>
            <p>{project.challenges}</p>
          </section>
        )}

        <section>
          <h3>Technologies</h3>
          <ul className="inline-list">
            {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </section>
      </div>

      <footer className="modal__footer">
        <a className="text-link" href={project.linkUrl} target="_blank" rel="noopener noreferrer">
          Source repository <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        {project.liveUrl && (
          <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </footer>
    </ModalDialog>
  );
}
