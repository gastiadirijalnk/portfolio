import Projects from "app/projects/page";

export default function CV() {
  const workExp = [
    {
      id: "1",
      title: "PT. Icon+ - Fullstack Web Developer",
      duration: "Jul 2025 - Dec 2025",
      description: [
        "Developed a web-based TOPSIS Decision Support System application for interal work evaluation.",
        "Built a real time data dashboard using Vue and Flask, reducing report generation time by 40% for internal teams.",
        "Collaborated with relevant departments to understand the technical evaluation criteria within the PLN Icon environment",
        "Created a structured test scenarios, dummy data, and user acceptance test flows to ensure alignment with user requirements",
      ]
    },
    {
      id: "2",
      title: "PT. Yawi Raya Bina Mandiri - Admin Assistant",
      duration: "Jul 2021 - Sep 2021",
      description: [
        "Helped launched a contactless attendance system using NFC cards. The backend and cloud storage was built and managed using Firebare Firestore",
        "Contributed to the management of three key departments (Security, Human Resources, and Adminstration) which increased work load efficiency for the respective departments by 23%",
      ]
    },
  ];

  const education = [
    {
      id: "1",
      title: "Politeknik Negeri Malang - Informatics Engineering",
      duration: "Aug 2022 - Oct 2026",
      score: "Cumulative GPA: 3.49 / 4.0",
    },

    {
      id: "2",
      title: "SMK Telkom Malang - Computer and Network Engineering",
      duration: "Jun 2019 - Jun 2022",
      score: "Cumulative GPA: 80,70 / 100",
    },
  ]

  return (
    <section>
      <div>
        <h1 className="mt-4 mb-4 text-2xl font-semibold tracking-tighter self-center">
          CV
        </h1>
        <p className="mb-8 whitespace-pre-line">{`
          Gastiadirijal N.K. \nEast Java, Indonesia
          `}</p>
      </div>
      <p className="mb-8">{`Graduate from State Polytechnic of Malang, majored in Informatics Engineering. I strive to exceed expectations by solving complex problems creatively, collaboratively and technicality. With strong communication skills, I aim to bring a unique perspective to the tasks at hand. I am enthusiastic about eploring new fields and making a meaningful impact.`}</p>

      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
        Work/Internship Experiences
      </h1>

      {workExp.map((item) => (
        <div className="mt-8 font-bold "
          key={item.id}
        >
          {item.title}
          <ul className=" text-gray-400 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="font-normal list-disc pl-5 ">
            {item.description.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
      <Projects />

      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
        Education
      </h1>

      {education.map((item) => (
        <div className="mt-8 font-bold"
          key={item.id}
        >
          {item.title}
          <ul className=" text-gray-400 italic font-normal ">
            {item.duration}
          </ul>
          <ul className="font-normal list-disc pl-5 ">
            <li>{item.score}</li>
          </ul>
        </div>
      ))}
    </section>
  );
}
