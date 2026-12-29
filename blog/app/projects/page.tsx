import ProjectList from "app/components/projectlist";
export default function Projects() {
  return (
    <section>
      <h1 className="mt-4 mb-8 text-2xl font-bold tracking-tighter self-center">
      Projects
        </h1>
      <p className="mb-4">
        I have made various projects, notably the most relevant to the job
        market are the software/web development projects in university, although
        I have also started to dabble in game development, and song writing.
      </p>
      <ProjectList />

      {/*{projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}*/}

    </section>
  );
}

