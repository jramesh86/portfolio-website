import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';
import { achievements } from '../../data/achievements';

const Achievements = () => (
  <section id="achievements" className="section achievements-section">
    <Container>
      <SectionHeading
        eyebrow="Achievements"
        title="Highlights"
        subtitle="A quick view of my academic momentum, technical focus, and readiness to contribute."
      />
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <MotionWrapper key={item.title} fadeUp delay={index * 0.06}>
            <article className="achievement-card">
              <span className="achievement-value">{item.value}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          </MotionWrapper>
        ))}
      </div>
    </Container>
  </section>
);

export default Achievements;
