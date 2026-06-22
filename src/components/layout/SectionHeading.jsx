import MotionWrapper from '../ui/MotionWrapper';

const SectionHeading = ({ eyebrow, title, subtitle, align = 'left' }) => (
  <MotionWrapper fadeUp>
    <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  </MotionWrapper>
);

export default SectionHeading;
