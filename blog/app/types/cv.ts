export default interface CV {
  workExp: {
    id: string;
    title: string;
    duration: string;
    description: string[];
  }[];
  education: {
    id: string;
    title: string;
    duration: string;
    score: string;
  }[];
}

