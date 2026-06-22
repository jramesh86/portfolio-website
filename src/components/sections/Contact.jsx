import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import { contact } from '../../data/contact';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';

const Contact = ({ addToast }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      addToast('Please fill in all fields before sending your message.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }

    addToast('Thanks for reaching out! Your message has been sent successfully.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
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
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={contact.form.nameLabel} />
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder={contact.form.emailLabel} />
              </div>
              <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder={contact.form.subjectLabel} />
              <textarea name="message" rows="6" value={form.message} onChange={handleChange} placeholder={contact.form.messageLabel} />
              <button type="submit" className="btn btn-primary">
                {contact.form.submitLabel}
              </button>
            </form>
          </MotionWrapper>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
