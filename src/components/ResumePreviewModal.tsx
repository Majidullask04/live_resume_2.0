import { ArrowUpRight, FileDown, X } from 'lucide-react';
import { DATA } from '../data';
import { ModalDialog } from './ModalDialog';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ isOpen, onClose }: ResumePreviewModalProps) {
  return (
    <ModalDialog open={isOpen} onClose={onClose} labelledBy="resume-title">
      <header className="modal__header">
        <div>
          <h2 id="resume-title">Resume overview</h2>
          <p className="modal__intro">A concise profile preview. Download the PDF for the complete resume.</p>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close resume preview">
          <X size={18} />
        </button>
      </header>

      <div className="resume-preview">
        <p className="resume-preview__title">{DATA.name}</p>
        <p>{DATA.title}</p>
        <p>{DATA.email} | {DATA.phone} | {DATA.location}</p>

        <section>
          <h3>Summary</h3>
          <p>{DATA.about}</p>
        </section>
        <section>
          <h3>Technical stack</h3>
          {DATA.categorizedTechStack.map((group) => (
            <p key={group.category}>
              <strong>{group.category}:</strong> {group.skills.join(', ')}
            </p>
          ))}
        </section>
        <section>
          <h3>Selected projects</h3>
          <ul>
            {DATA.projects.filter((project) => project.featured).slice(0, 4).map((project) => (
              <li key={project.id}>{project.title}: {project.description}</li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="modal__footer">
        <a className="button button--primary" href="/resume.pdf" download>
          <FileDown size={16} aria-hidden="true" />
          Download resume PDF
        </a>
        <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">
          Open PDF <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </footer>
    </ModalDialog>
  );
}
