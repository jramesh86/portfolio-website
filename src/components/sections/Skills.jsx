import { skills } from '../../data/skills';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';

const Skills = () => (
  <section id="skills" className="section skills-section">
    <Container>
      <SectionHeading eyebrow="Skills" title="Core strengths and technical focus" />
      <div className="skills-grid">
        {skills.map((group, index) => (
          <MotionWrapper key={group.category} fadeUp delay={index * 0.06}>
            <div className="skill-category">
              <div className="skill-category-top">
                <h3>{group.category}</h3>
                <span>{group.level || 'Advanced'}</span>
              </div>
              <div className="skill-pills">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </MotionWrapper>
        ))}
      </div>
    </Container>
  </section>
);

export default Skills;
