import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import { contact } from '../../data/contact';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';

const Contact = () => (
  <section id="contact" className="section contact-section">
    <Container>
      <div className="contact-grid">
        <MotionWrapper fadeUp>
          <div className="contact-info">
            <SectionHeading eyebrow="Contact" title="Let’s connect" />
            <p>{contact.intro}</p>
            <div className="contact-list">
              <a href={`mailto:${contact.email}`}>
                <FaEnvelope /> {contact.email}
              </a>
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>
                <FaPhone /> {contact.phone}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin /> LinkedIn
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>
            </div>
          </div>
        </MotionWrapper>

        <MotionWrapper fadeUp delay={0.08}>
          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder={contact.form.nameLabel} />
              <input type="email" placeholder={contact.form.emailLabel} />
            </div>
            <input type="text" placeholder={contact.form.subjectLabel} />
            <textarea rows="6" placeholder={contact.form.messageLabel} />
            <button type="submit" className="btn btn-primary">
              {contact.form.submitLabel}
            </button>
          </form>
        </MotionWrapper>
      </div>
    </Container>
  </section>
);

export default Contact;
