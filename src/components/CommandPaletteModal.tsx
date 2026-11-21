import { ArrowUpRight, FileDown, Mail, X } from 'lucide-react';
import { ModalDialog } from './ModalDialog';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const sectionLinks = [
  { label: 'Profile', href: '#profile' },
  { label: 'Experience and education', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical stack', href: '#technical-stack' },
  { label: 'Certifications and open source', href: '#credentials' },
];

export function CommandPaletteModal({
  isOpen,
  onClose,
  onOpenContact,
}: CommandPaletteModalProps) {
  return (
    <ModalDialog open={isOpen} onClose={onClose} labelledBy="command-title" className="modal--compact">
      <header className="modal__header">
        <h2 id="command-title">Go to</h2>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close navigation">
          <X size={18} />
        </button>
      </header>
      <nav className="command-list" aria-label="Resume sections">
        {sectionLinks.map(({ label, href }) => (
          <a className="command-list__link" href={href} key={href} onClick={onClose}>
            <span>{label}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
        <a className="command-list__link" href="/resume.pdf" download onClick={onClose}>
          <span>Download resume PDF</span>
          <FileDown size={16} aria-hidden="true" />
        </a>
        <button
          className="command-list__link"
          type="button"
          onClick={() => {
            onClose();
            onOpenContact();
          }}
        >
          <span>Contact</span>
          <Mail size={16} aria-hidden="true" />
        </button>
      </nav>
      <p className="modal__hint">Press Escape to close.</p>
    </ModalDialog>
  );
}
