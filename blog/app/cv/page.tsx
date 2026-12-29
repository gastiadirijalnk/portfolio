export default function CV() {
  const workExp = [
    {
      id: "1",
      title: "PT.Icon+",
      duration: "Jul 2025 - Dec 2025",
      description: "testing rawr",
    },
    {
      id: "2",
      title: "PT.2",
      duration: "Jul 2025 - Dec 2025",
      description: "testing rawr",
    },
  ];

  const projects = [
    {
      id: "1",
      title: "Ear Trainer for Musical Pitch Recognition",
      duration: "Jan 2026 - Jun 2026",
      description: "RAWR",
    },
    {
      id: "2",
      title: "HRIS CMLabs",
      duration: "Jan 2024 - Apr 2026",
      description: "RAWR@2",
    },
  ];
  const education = [
    {
      id: "1",
      title: "Politeknik Negeri Malang",
      duration: "Aug 2022 - Oct 2026",
      description: "Cumulative GPA: 3.49 / 4.0",
    },

    {
      id: "2",
      title: "SMK Telkom Malang",
      duration: "Jun 2019 - Jun 2022",
      description: "Cumulative GPA: 80,70 / 100",
    },
  ]
  return (
    <section>
      <div>
        <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
          CV
        </h1>
        <p className="mb-8 whitespace-pre-line">{`
          Gastiadirijal N.K. \nEast Java, Indonesia
          `}</p>
      </div>
      <p className="mb-8">{`A fresh graduate that studied Informatics Engineering`}</p>

      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
        Work/Internship Experiences
      </h1>
      {workExp.map((item) => (
        <ul
          className=" list-disc pl-5 font-semibold  text-red-500"
          key={item.id}
        >
          <li>{item.title}</li>
          <ul className=" text-cyan-600 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="mb-4 text-yellow-600 font-normal ">
            {item.description}
          </ul>
        </ul>
      ))}

      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
        Projects
      </h1>

      {projects.map((item) => (
        <ul
          className=" list-disc pl-5 font-semibold  text-red-500"
          key={item.id}
        >
          <li>{item.title}</li>
          <ul className=" text-cyan-600 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="mb-4 text-yellow-600 font-normal ">
            {item.description}
          </ul>
        </ul>
      ))}

      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
        Education
      </h1>

      {education.map((item) => (
        <ul
          className=" list-disc pl-5 font-semibold  text-red-500"
          key={item.id}
        >
          <li>{item.title}</li>
          <ul className=" text-cyan-600 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="mb-4 text-yellow-600 font-normal ">
            {item.description}
          </ul>
        </ul>
      ))}

    </section>
  );
}
