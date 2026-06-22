import { personal } from '../../data/personal';
import Container from './Container';
import SocialLinks from '../ui/SocialLinks';

const Footer = ({ addToast }) => (
  <footer className="footer">
    <Container>
      <div className="footer-content">
        <div>
          <h3>{personal.fullName}</h3>
          <p>{personal.tagline} | Computer Science Student</p>
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <SocialLinks className="footer-socials" addToast={addToast} />
      </div>
      <p className="footer-note">Built with passion for development and continuous learning</p>
    </Container>
  </footer>
);

export default Footer;
