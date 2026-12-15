import { Calendar, ArrowRight } from 'lucide-react';
import { contact, getWhatsAppUrl } from '../data/content';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-card">
        <h2>{contact.heading}</h2>
        <p>{contact.description}</p>
        <a
          className="btn btn-navy"
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Calendar size={18} strokeWidth={2.4} />
          {contact.buttonLabel}
          <ArrowRight size={18} strokeWidth={2.5} />
        </a>
      </div>
    </section>
  );
}
