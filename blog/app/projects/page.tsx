import Image from "next/image";
import Link from "next/link";
export default function Projects() {
  const projects = [
    {
      id: "1",
      title: "Ear Trainer",
      content:
        "The Ear Trainer application aims to help Politenik Negeri Malang (State Polytechnic of Malang)’s Art Club Students (Theatrisic) who wants to better themselves with recognizing different musical notes. ",
      imgURL: "/assets/ear_trainer_homepage.png",
      alt: "eartrainer1",
      href: "https://github.com/gastiadirijalnk/ear_trainer"
    },
    {
      id: "2",
      title: "HRIS CMLabs",
      content:
        "HRIS (Human Resource Information System) is an information system designed to help companies manage human resources data efficiently. The project was in collaboration with CMLabs, a company that excels in digital marketing agency, specializing in SEO and GEO services.",
      imgURL: "/assets/ear_trainer_pitch",
      alt: "hris1",
      href: "https://github.com/gastiadirijalnk/PBL_CMLabs"
    },
  ];
  return (
    <section>
      <div>
        <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center ">
      Projects
        </h1>
      </div>
      {projects.map((item) => (
        <li className="" typeof="h1" key={item.id}>
          <Link
            className="font-semibold hover:underline hover:text-red-400"
            href={item.href}
          >
            {item.title}
          </Link>
          <ul className="m-4">
            {item.content}
            <ul className="bg-green-600 rounded-md ">
              <Image
                key={item.id}
                className="rounded-md bg-red-400 mt-2"
                alt={item.title || "Project Image1"}
                src={item.imgURL}
                width={250}
                height={250}
              />
            </ul>
          </ul>
        </li>
      ))}
    </section>
  );
}

