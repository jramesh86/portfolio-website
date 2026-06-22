import { projects } from '../../data/projects';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import ProjectCard from '../ui/ProjectCard';

const Projects = ({ addToast }) => (
  <section id="projects" className="section projects-section">
    <Container>
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        subtitle="A selection of projects that reflect my interest in full-stack development, backend systems, and practical problem-solving."
      />
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} addToast={addToast} />
        ))}
      </div>
    </Container>
  </section>
);

export default Projects;
