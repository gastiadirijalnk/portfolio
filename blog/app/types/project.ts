export default interface Project {
  id: string;
  title: string;
  description: string;
  duration: string;
  imgURL: string[];
  tags: string[];
  liveURL: string;
  alt: string | undefined;
}
