import Project from "app/types/project";
export const projects: Project[] = [
  {
    id: "1",
    title: "Ear Trainer",
    alt: "eartrainer1",
    duration: "Jan 2026-Jun 2026",
    tags: ["Flutter", "Software Development"],
    description:
      "The Ear Trainer application aims to help Politenik Negeri Malang (State Polytechnic of Malang)’s Art Club Students (Theatrisic) who wants to better themselves with recognizing different musical notes. ",
    imgURL: [
      "/assets/ear_trainer_homepage.png",
      "/assets/ear_trainer_pitch.png",
    ],
    liveURL: "https://github.com/gastiadirijalnk/ear_trainer",
  },
  {
    id: "2",
    alt: "hris1",
    duration: "Jan 2024-Apr 2024",
    title: "HRIS CMLabs",
    tags: ["Next.js", "Web Development"],
    description:
      "HRIS (Human Resource Information System) is an information system designed to help companies manage human resources data efficiently. The project was in collaboration with CMLabs, a company that excels in digital marketing agency, specializing in SEO and GEO services.",
    imgURL: ["/assets/eyes.png", "/assets/floppa.png"],
    liveURL: "https://github.com/gastiadirijalnk/PBL_CMLabs",
  },
  {
    id: "3",
    alt: "hiraeth1",
    duration: "Jun? 2022 - Present",
    title: "hiraeth",
    tags: ["Song Writing", "Audio Production"],
    description: "RAWRAWRAW",
    imgURL: ["/assets/eyes.png", "/assets/floppa.png"],
    liveURL:
      "https://open.spotify.com/artist/7t9ql7tzOArsdQaQUNDhce?si=gW39BQsQRkeajWj3wurYFg",
    artistId: "7t9ql7tzOArsdQaQUNDhce",
  }
]
