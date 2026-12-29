import CV from "app/types/cv";
export const cv: CV = {
  workExp: [
    {
      id: "1",
      title: "PT. Icon+ - Fullstack Web Developer",
      duration: "Jul 2025-Dec 2025",
      description: [
        "Developed a web-based TOPSIS Decision Support System application for interal work evaluation.",
        "Built a real time data dashboard using Vue and Flask, reducing report generation time by 40% for internal teams.",
        "Collaborated with relevant departments to understand the technical evaluation criteria within the PLN Icon environment",
        "Created a structured test scenarios, dummy data, and user acceptance test flows to ensure alignment with user requirements",
      ],
    },
    {
      id: "2",
      title: "PT. Yawi Raya Bina Mandiri - Admin Assistant",
      duration: "Jul 2021 - Sep 2021",
      description: [
        "Helped launched a contactless attendance system using NFC cards. The backend and cloud storage was built and managed using Firebare Firestore",
        "Contributed to the management of three key departments (Security, Human Resources, and Adminstration) which increased work load efficiency for the respective departments by 23%",
      ],
    },
  ],
  education: [
    {
      id: "1",
      title: "Politeknik Negeri Malang - Informatics Engineering",
      duration: "Aug 2022 - Oct 2026",
      score: "Cumulative GPA: 3.49 / 4.0",
    },
    {
      id: "2",
      title: "SMK Telkom Malang - Computer and Network Engineering",
      duration: "Jun 2019-Jun 2022",
      score: "Cumulative GPA: 80,70 / 100",
    },
  ],
}
