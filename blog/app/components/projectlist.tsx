import ProjectCard from "app/components/projectcard";
import { projects } from "app/data/projects";

export default function ProjectList() {
  return (
    <div>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
