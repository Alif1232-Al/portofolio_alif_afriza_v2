import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import ProjectCard from "@/components/cards/ProjectCard";

import { projects } from "@/data/projects";

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="Featured Projects"
          subtitle="Selected projects showcasing modern UI, frontend engineering, and interactive experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ProjectsSection;