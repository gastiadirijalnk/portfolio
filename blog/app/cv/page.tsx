import Projects from "app/projects/page";
import { cv } from "app/data/cv";
import ProjectCard from "app/components/projectcard";
import ProjectList from "app/components/projectlist";

export default function CV() {

  return (
    <section>
      <div>
        <h1 className="mt-4 mb-4 text-2xl font-semibold tracking-tighter self-center">
          cv
        </h1>
        <p className="mb-8 whitespace-pre-line">{`
          Gastiadirijal N.K. \nEast Java, Indonesia
          `}</p>
      </div>
      <p className="mb-8">
        Graduate from State Polytechnic of Malang, majored in Informatics
        Engineering. I strive to exceed expectations by solving complex problems
        creatively, collaboratively and technicality. With strong communication
        skills, I aim to bring a unique perspective to the tasks at hand.
        Enthusiastic about exploring new fields and making a meaningful impact.
      </p>

      <h1 className="mt-4 mb-8 text-2xl font-bold">Work Experience</h1>
      {cv.workExp.map((work) => (
        <div className="mt-6" key={work.id}>
          <h3 className="font-bold">{work.title}</h3>
          <p className="text-sm  italic">{work.duration}</p>
          <ul className="list-disc ml-5 mt-2 space-y-1">
            {work.description.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
      <h1 className="mt-4 mb-8 text-2xl font-bold">Projects </h1>
      <ProjectList />
      <h1 className="mt-4 mb-8 text-2xl font-bold">Education </h1>
      {cv.education.map((edu) => (
        <div className="mt-6" key={edu.id}>
          <h3 className="font-bold">{edu.title}</h3>
          <p className="text-sm italic">{edu.duration}</p>
          <p className="mt-1">{edu.score}</p>
        </div>
      ))}
    </section>
  );
}
