import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { navLinks } from '../../data/navLinks';
import { personal } from '../../data/personal';
import Container from './Container';

const Navbar = ({ addToast, scrolled }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.2,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeClick = (e) => {
    if (!personal.resumeLink) {
      e.preventDefault();
      addToast('Resume file is currently unavailable. Please check back soon or contact me directly.', 'info');
    }
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <Container className="nav-wrap">
        <button className="nav-logo" onClick={() => handleNavClick('home')} aria-label="Go to home">
          <span>JR</span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a href={personal.resumeLink} className="nav-cta" target="_blank" rel="noreferrer" onClick={handleResumeClick}>
            Resume
          </a>
        </nav>
      </Container>
    </header>
  );
};

export default Navbar;
