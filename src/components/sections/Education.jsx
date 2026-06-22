import { education } from '../../data/education';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';
import { FaCode, FaLaptopCode, FaServer } from 'react-icons/fa';

const icons = [FaCode, FaLaptopCode, FaServer];

const Education = () => (
  <section id="education" className="section education-section">
    <Container>
      <SectionHeading eyebrow="Education" title="Academic background" />
      <div className="education-timeline">
        {education.map((item, index) => {
          const Icon = icons[index] || FaCode;
          return (
            <MotionWrapper key={item.degree} fadeUp delay={index * 0.08}>
              <div className="education-card">
                <div className="edu-icon">
                  <Icon />
                </div>
                <div>
                  <span>{item.year}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <strong>{item.detail}</strong>
                </div>
              </div>
            </MotionWrapper>
          );
        })}
      </div>
    </Container>
  </section>
);

export default Education;
