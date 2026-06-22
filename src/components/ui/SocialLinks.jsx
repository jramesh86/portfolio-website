import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import { contact } from '../../data/contact';

const SocialLinks = ({ className = '', addToast }) => (
  <div className={`social-links ${className}`}>
    <a href={`mailto:${contact.email}`} aria-label="Email" onClick={() => addToast?.('Email link opened successfully.', 'info')}>
      <FaEnvelope />
    </a>
    <a href={contact.phone ? `tel:${contact.phone.replace(/[^+\d]/g, '')}` : '#'} aria-label="Phone">
      <FaPhone />
    </a>
    <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <FaLinkedin />
    </a>
    <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
      <FaGithub />
    </a>
  </div>
);

export default SocialLinks;
