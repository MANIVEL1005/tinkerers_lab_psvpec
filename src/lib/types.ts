
export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  technologies: string[];
  author: {
    name: string;
    avatarUrl: string;
  };
};

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'upcoming' | 'past';
};

export type Workshop = {
  id: string;
  title: string;
  description: string;
  category: 'Fabrication' | 'Electronics' | 'Software';
  instructor: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  socials: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    youtube?: string;
    email?: string;
    whatsapp?: string;
  };
};

// Renaming the old Project type to avoid conflicts
export type ShowcaseProject = Project;
export type ShowcaseWorkshop = Workshop;
