
export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  category: "Full Stack" | "Frontend" | "Mobile" | "Backend";
  links: {
    live?: string;
    github?: string;
  };
  features: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    other?: string[];
  };
  roles: string[];
  images: {
    main: string;
    gallery: string[];
  };
}

export const projects: Project[] = [
  
];
