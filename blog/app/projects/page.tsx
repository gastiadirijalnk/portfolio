export default function Projects() {
  const projects = [
    {
      title: "Fullstack Web Developer",
      content:
        "The Ear Trainer application aims to help Politenik Negeri Malang (State Polytechnic of Malang)’s Art Club Students (Theatrisic) who wants to better themselves with recognizing different musical notes. ",
    },
    {
      title: "HRIS CMLabs",
      content:
        "HRIS (Human Resource Information System) is an information system designed to help companies manage human resources data efficiently. The project was in collaboration with CMLabs, a company that excels in digital marketing agency, specializing in SEO and GEO services.",
    },
  ];
  return (
    <div className="mb-8 text-2xl font-semibold tracking-tighter self-center ">
      Projects
      <div className="mb-4">
        {projects.map((item) => (
          <ul className="list-disc pl-5">
            <li className="m-2 " key={item.content}>
              <li className="text-blue-200" content={item.content}>
                {item.title}
                <ul className="text-green-700">{item.content}</ul>
              </li>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}

