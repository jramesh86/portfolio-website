import { personal } from '../../data/personal';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';

const About = () => (
  <section id="about" className="section about-section">
    <Container>
      <div className="about-grid">
        <MotionWrapper fadeUp delay={0.05}>
          <SectionHeading eyebrow="About Me" title="Focused on building strong software skills." />
        </MotionWrapper>
        <MotionWrapper fadeUp delay={0.1}>
          <div className="about-content">
            {personal.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-focus-list">
              {personal.focusAreas.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
          </div>
        </MotionWrapper>
      </div>
      <div className="about-highlights">
        <div>
          <span>Degree</span>
          <strong>{personal.title}</strong>
        </div>
        <div>
          <span>College</span>
          <strong>{personal.collegeName}</strong>
        </div>
        <div>
          <span>Score</span>
          <strong>{personal.score}</strong>
        </div>
        <div>
          <span>Interests</span>
          <strong>Web Development, Software Development, Problem Solving</strong>
        </div>
      </div>
    </Container>
  </section>
);

export default About;
