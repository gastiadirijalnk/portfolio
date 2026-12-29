import Image from "next/image";
import Link from "next/link";
export default function Projects() {
  const projects = [
    {
      id: "1",
      title: "Ear Trainer",
      content:
        "The Ear Trainer application aims to help Politenik Negeri Malang (State Polytechnic of Malang)’s Art Club Students (Theatrisic) who wants to better themselves with recognizing different musical notes. ",
      imgURL: [
        "/assets/ear_trainer_homepage.png",
        "/assets/ear_trainer_pitch.png",
      ],
      alt: "eartrainer1",
      href: "https://github.com/gastiadirijalnk/ear_trainer"
    },
    {
      id: "2",
      title: "HRIS CMLabs",
      content:
        "HRIS (Human Resource Information System) is an information system designed to help companies manage human resources data efficiently. The project was in collaboration with CMLabs, a company that excels in digital marketing agency, specializing in SEO and GEO services.",
      imgURL: ["/assets/eyes.png", "/assets/floppa.png"],
      alt: "hris1",
      href: "https://github.com/gastiadirijalnk/PBL_CMLabs"
    },
  ];
  return (
    <section>
      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
      Projects
        </h1>

      {projects.map((item) => (
        <ul className="list-disc" typeof="h1" key={item.id}>
          <Link
            className="font-bold hover:underline hover:text-red-400"
            href={item.href}
          >
            {item.title}
          </Link>
          <ul className="m-4">
            {item.content}
            <p className="flex-auto  bg-gray-700 rounded-md ">
              {item.imgURL.map((src, index) => (
                <Image
                  key={index}
                  className="flex flex-row gap-4  rounded-md mt-2"
                  alt={item.title || "Project Image1"}
                  src={src}
                  width={250}
                  height={250}
                />
              ))}
            </p>
          </ul>
        </ul>
      ))}
    </section>
  );
}

