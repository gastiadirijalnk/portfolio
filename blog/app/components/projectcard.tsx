import Link from "next/link";
import Project from "app/types/project";
import Image from "next/image";
interface ProjectCardProps {
  project : Project
}
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div>
      <ul className="list-disc " key={project.id}>
        <Link
          className="font-bold underline hover:underline hover:text-red-500"
          href={project.liveURL}
        >
          {project.title}
        </Link>
        <div className="header-row">{project.tags}</div>
        <p className="text-sm text-gray-500 italic">{project.duration}</p>
        <ul className="m-4">
          {project.description}
          <p className="flex-auto bg-gray-600 rounded-md mx-auto">
            {project.imgURL.map((src, index) => (
              <Image
              alt={project.title || "Sorry can't find it right now"}
              key={index}
              className="flex flex-row gap-4 rounded-md mt-2"
              src={src}
              width={250}
              height={250}
              />
            ))}
          </p>
        </ul>

      </ul>

    </div>

  )

};
