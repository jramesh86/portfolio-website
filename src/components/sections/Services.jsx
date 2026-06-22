import { services } from '../../data/services';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import MotionWrapper from '../ui/MotionWrapper';
import ServiceCard from '../ui/ServiceCard';

const Services = () => (
  <section id="services" className="section services-section">
    <Container>
      <SectionHeading eyebrow="What I Do" title="Development focus areas" />
      <div className="services-grid">
        {services.map((service, index) => (
          <MotionWrapper key={service.title} fadeUp delay={index * 0.08}>
            <ServiceCard {...service} />
          </MotionWrapper>
        ))}
      </div>
    </Container>
  </section>
);

export default Services;
