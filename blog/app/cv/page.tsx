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
    {
      id: "3",
      title: "PT.Icon+",
      duration: "Jul 2025 - Dec 2025",
      description: "testing rawr",
    },
  ];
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
        Work/Intership Experiences
      </h1>
      {workExp.map((item) => (
        <ul
          className=" list-disc pl-5 font-semibold  text-red-500"
          key={item.id}
        >
          <li>{item.title}</li>
          <ul className="m-2 text-cyan-600 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="m-4 text-yellow-600 font-normal ">
            {item.description}
          </ul>
        </ul>
      ))}

    </section>
  );
}
