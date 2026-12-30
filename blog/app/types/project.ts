export default interface Project {
  id: string;
  title: string;
  description: string;
  duration: string;
  imgURL: string | string[];
  tags: string[];
  liveURL?: string;
  alt: string | undefined;
  artistId?: string
}

export type ProjectTags = Project["tags"]
