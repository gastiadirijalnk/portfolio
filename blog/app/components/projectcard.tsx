import Link from "next/link";
import Project from "app/types/project";
import Image from "next/image";
import { Brackets } from "lucide-react";
interface ProjectCardProps {
  project : Project
}
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div>
      <ul className="list-disc" key={project.id}>
        <div className="">
          <Link className="font-bold underline"
          href={project.liveURL}
        >
          {project.title}
        </Link>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2  rounded-full "
            >
              <Brackets className="h-3 w-3 " />
              {tag}
            </span>
          ))}
        </div>
        <p className="text-sm italic">{project.duration}</p>
        <ul className="m-4 mb-8">
          {project.description}
          <div className=" bg-gradient-to-br from-indigo-700 to-cyan-700 flex flex-wrap flex-row  shadow-xl backdrop-blur-md rounded-md mx-auto">
            {project.imgURL.map((src, index) => (
              <Image
              alt={project.title || "Sorry can't find it right now"}
              key={index}
                className="flex flex-row gap-2 rounded-md m-2"
                src={src ?? "/assets/floppa.png"}
              width={250}
              height={250}
              />
            ))}
          </div>
        </ul>

      </ul>

    </div>

  )

};
