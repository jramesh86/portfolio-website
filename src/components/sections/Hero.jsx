import { FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { personal } from '../../data/personal';
import Button from '../ui/Button';
import Container from '../layout/Container';

const Hero = ({ addToast }) => (
  <section id="home" className="hero-section">
    <div className="hero-orb hero-orb-one" />
    <div className="hero-orb hero-orb-two" />
    <Container className="hero-grid">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <p className="eyebrow">{personal.title}</p>
        <h1>
          {personal.fullName.split(' ')[0]} <span>{personal.fullName.split(' ').slice(1).join(' ')}</span>
        </h1>
        <h2>{personal.heroHeading}</h2>
        <p className="hero-text">{personal.heroSummary}</p>

        <div className="hero-actions">
          <Button href="#projects">View Projects</Button>
          <Button href="#contact" variant="secondary">Contact Me</Button>
          <Button
            href={personal.resumeLink}
            variant="outline"
            onClick={(e) => {
              if (!personal.resumeLink) {
                e.preventDefault();
                addToast('Resume file is currently unavailable. Please check back soon or contact me directly.', 'info');
              }
            }}
          >
            <FaDownload /> Download Resume
          </Button>
        </div>

        <div className="hero-meta">
          <span>{personal.availability}</span>
          {personal.focusAreas.map((area) => (
            <span key={area}>{area}</span>
          ))}
          <span>
            <FaMapMarkerAlt /> {personal.location}
          </span>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
      >
        <div className="profile-card">
          <div className="profile-ring" />
          <img src={personal.profileImage} alt={personal.fullName} />
          <div className="profile-badge">Available</div>
        </div>
      </motion.div>
    </Container>
  </section>
);

export default Hero;
