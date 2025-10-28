

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  imageHint: string;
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

export type ShowcaseWorkshop = {
  id: string;
  title: string;
  description: string;
  category: 'Fabrication' | 'Electronics' | 'Software' | 'Creative';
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

// Types for user dashboard submissions and admin management
export type Project = {
    id: string;
    title: string;
    description: string;
    submittedBy: string;
    status: 'pending' | 'approved' | 'rejected';
}

export type LabAccessRequest = {
    id: string;
    userId: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
}

export type Task = {
    id: string;
    description: string;
    assignedTo: string;
    status: 'pending' | 'completed';
    completedAt?: any;
}

export type UserProfile = {
    id: string;
    uid: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    isVerified: boolean;
    createdAt?: any;
    year?: string;
    collegeName?: string;
    registrationNo?: string;
    phoneNumber?: string;
}
