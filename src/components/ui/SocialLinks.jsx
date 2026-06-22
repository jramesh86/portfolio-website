import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import { contact } from '../../data/contact';

const iconMap = {
  email: FaEnvelope,
  phone: FaPhone,
  github: FaGithub,
  linkedin: FaLinkedin,
};

const SocialLinks = ({ className = '' }) => (
  <div className={`social-links ${className}`}>
    <a href={`mailto:${contact.email}`} aria-label="Email">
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
