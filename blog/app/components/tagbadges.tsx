// import {} from "app/types/project";
//
import Project from "app/types/project";
import { projects } from "app/data/projects";
interface ProjectTagsProps {
  projectTags: ProjectTags;
}
export default function ProjectTagBadges({ projectTags }: ProjectTagsProps) {
  return (
    <div>
      {projectTags.map((project) => (
        <projectTags key={project.id} project={project} />
      ))}
    </div>
  )
};
