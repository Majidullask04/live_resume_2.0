import { useState } from 'react';
import { Check, Copy, Mail, Phone, X } from 'lucide-react';
import { DATA } from '../data';
import { ModalDialog } from './ModalDialog';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copyMessage, setCopyMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.email);
      setCopyMessage('Email address copied.');
    } catch {
      setCopyMessage(`Clipboard unavailable. Email: ${DATA.email}`);
    }
  };

  return (
    <ModalDialog open={isOpen} onClose={onClose} labelledBy="contact-title" className="modal--compact">
      <header className="modal__header">
        <div>
          <h2 id="contact-title">Contact Majidulla</h2>
          <p className="modal__intro">Direct contact for engineering roles and collaboration.</p>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close contact dialog">
          <X size={18} />
        </button>
      </header>

      <div className="contact-options">
        <a className="contact-option" href={`mailto:${DATA.email}`}>
          <Mail size={18} aria-hidden="true" />
          <span>{DATA.email}</span>
        </a>
        <button className="contact-option" type="button" onClick={copyEmail}>
          <Copy size={18} aria-hidden="true" />
          <span>Copy email address</span>
          {copyMessage.startsWith('Email address copied') && <Check size={16} aria-hidden="true" />}
        </button>
        <a className="contact-option" href={`tel:${DATA.phoneRaw}`}>
          <Phone size={18} aria-hidden="true" />
          <span>{DATA.phone}</span>
        </a>
        <a className="contact-option" href={DATA.links.linkedin} target="_blank" rel="noopener noreferrer">
          <span>LinkedIn</span>
        </a>
        <a className="contact-option" href={DATA.links.github} target="_blank" rel="noopener noreferrer">
          <span>GitHub</span>
        </a>
      </div>
      <p className="modal__status" aria-live="polite">{copyMessage}</p>
    </ModalDialog>
  );
}
