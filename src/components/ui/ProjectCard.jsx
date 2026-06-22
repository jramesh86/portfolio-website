import { motion } from 'framer-motion';
import Button from './Button';

const ProjectCard = ({ project, index, addToast }) => (
  <motion.article
    className={`project-card ${index % 2 === 1 ? 'project-two' : ''}`}
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    whileHover={{ y: -6 }}
  >
    <div className="project-visual">
      <div className="browser-frame">
        <div className="browser-top">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-content">
          <div className="mock-chart" />
          <div className="mock-panel" />
        </div>
      </div>
    </div>
    <div className="project-content">
      <div className="project-stack">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <ul>
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <div className="project-actions">
        <Button href={project.github} variant="primary" size="small">
          View Code
        </Button>
        <Button
          href={project.demo}
          variant="secondary"
          size="small"
          onClick={(e) => {
            if (!project.demo || project.demo === '#') {
              e.preventDefault();
              addToast('Live demo is not available yet. You can view the source code on GitHub.', 'info');
            }
          }}
        >
          Live Demo
        </Button>
      </div>
    </div>
  </motion.article>
);

export default ProjectCard;
