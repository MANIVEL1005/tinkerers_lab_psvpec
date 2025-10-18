
import type { Project, Event, Workshop, TeamMember } from './types';
import { PlaceHolderImages } from './placeholder-images';

const allenSamjeImage = PlaceHolderImages.find((img) => img.id === "team-lead-6");

export const projects: Project[] = [
  {
    id: '1',
    title: 'Automated Hydroponics System',
    description: 'An IoT-based system to automate and monitor plant growth in a soilless environment.',
    longDescription: 'This project utilizes various sensors to monitor environmental factors such as humidity, temperature, and pH levels of the water. The data is fed to a central microcontroller which then controls pumps, lights, and nutrient dispensers to create the optimal growing environment. A web-based dashboard allows for remote monitoring and control.',
    imageUrl: 'https://picsum.photos/seed/proj1/600/400',
    technologies: ['IoT', 'React', 'Firebase', 'Arduino'],
    author: {
      name: 'Priya Sharma',
      avatarUrl: 'https://picsum.photos/seed/author1/40/40',
    },
  },
  {
    id: '2',
    title: 'Obstacle-Avoiding Rover',
    description: 'A semi-autonomous rover that uses ultrasonic sensors to navigate its surroundings.',
    longDescription: 'Built on a custom 3D printed chassis, this rover is powered by a Raspberry Pi. It uses multiple ultrasonic sensors to map its immediate environment and avoid collisions. The rover can be controlled remotely via a web interface or set to an autonomous exploration mode. Future plans include adding a camera for computer vision capabilities.',
    imageUrl: 'https://picsum.photos/seed/proj2/600/400',
    technologies: ['Robotics', 'Python', 'Raspberry Pi', '3D Printing'],
    author: {
      name: 'Rohan Verma',
      avatarUrl: 'https://picsum.photos/seed/author2/40/40',
    },
  },
  {
    id: '3',
    title: 'Smart E-Bike Conversion Kit',
    description: 'A modular kit to convert any standard bicycle into a smart electric bike.',
    longDescription: 'This project focuses on creating an affordable and easy-to-install kit that adds electric propulsion to a regular bike. It includes a hub motor, a custom-designed battery pack with a Battery Management System (BMS), and a controller. The "smart" aspect comes from a companion app that tracks speed, distance, battery level, and allows for different assist modes.',
    imageUrl: 'https://picsum.photos/seed/proj6/600/400',
    technologies: ['EV', 'Mobile App', 'IoT'],
    author: {
      name: 'Anjali Singh',
      avatarUrl: 'https://picsum.photos/seed/author3/40/40',
    },
  },
  {
    id: '4',
    title: '3D Printed Prosthetic Hand',
    description: 'A low-cost, functional prosthetic hand created using 3D printing technology.',
    longDescription: 'Leveraging open-source designs, this project aims to provide highly customized and affordable prosthetic hands. The design is lightweight and actuated by wrist movement, allowing the user to grip objects. All parts are printed in PLA and PETG for a balance of strength and flexibility.',
    imageUrl: 'https://picsum.photos/seed/proj5/600/400',
    technologies: ['3D Printing', 'CAD', 'Prototyping'],
    author: {
      name: 'Vikram Reddy',
      avatarUrl: 'https://picsum.photos/seed/author4/40/40',
    },
  },
    {
    id: '5',
    title: 'AI Waste Sorter',
    description: 'A machine that uses computer vision to automatically sort different types of recyclable waste.',
    longDescription: 'This project addresses the challenge of waste management by automating the sorting process. A conveyor belt moves waste items under a camera. A machine learning model running on a Jetson Nano identifies the type of waste (e.g., plastic, paper, glass) and actuates a series of robotic arms to divert the item into the correct bin. The model was trained on a custom dataset of thousands of images.',
    imageUrl: 'https://picsum.photos/seed/proj4/600/400',
    technologies: ['Robotics', 'AI/ML', 'Python', 'Computer Vision'],
    author: {
      name: 'Sameer Khan',
      avatarUrl: 'https://picsum.photos/seed/author5/40/40',
    },
  },
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Innovate-a-Thon 2024',
    description: 'A 24-hour hackathon focused on solving real-world problems with technology. Open to all students.',
    date: '2024-10-26',
    type: 'upcoming',
  },
  {
    id: '2',
    title: 'Guest Lecture: Intro to EV Technology',
    description: 'A talk by an industry expert from Ather Energy on the future of electric vehicles.',
    date: '2024-11-15',
    type: 'upcoming',
  },
  {
    id: '3',
    title: 'Robotics Bootcamp',
    description: 'A week-long intensive training on building and programming autonomous robots.',
    date: '2024-08-05',
    type: 'past',
  },
  {
    id: '4',
    title: 'Lab Inauguration Day',
    description: 'The official opening ceremony of the PSVPEC Tinkerers Hub.',
    date: '2024-03-20',
    type: 'past',
  },
];

export const workshops: Workshop[] = [
  {
    id: '1',
    title: '3D Printing Essentials',
    description: 'Learn the basics of 3D modeling with Fusion 360 and how to operate our 3D printers.',
    category: 'Fabrication',
    instructor: 'Dr. Anand Kumar',
  },
  {
    id: '2',
    title: 'Arduino & IoT Fundamentals',
    description: 'Get started with the world of IoT using Arduino boards and various sensors.',
    category: 'Electronics',
    instructor: 'Priya Sharma',
  },
  {
    id: '3',
    title: 'Intro to React & Firebase',
    description: 'Build your first web application with React and connect it to a real-time database.',
    category: 'Software',
    instructor: 'Rohan Verma',
  },
  {
    id: '4',
    title: 'PCB Design and Milling',
    description: 'Design your own custom circuit boards using KiCad and mill them in the lab.',
    category: 'Electronics',
    instructor: 'Prof. Meena Patel',
  },
];

export const facultyMentors: TeamMember[] = [
  {
    id: 'f1',
    name: 'Dr.X.Mercilin Raajini M.E.,Ph.D.',
    role: 'Professor/ECE Department',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/06/image-4.png',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 'f2',
    name: 'Dr.T.Surulivel rajan',
    role: 'Associate Professor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/07/image-10.png',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 'f3',
    name: 'Mr.P.Vijayaraghavan',
    role: 'Assistant Professor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/07/image-13.png',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 'f4',
    name: 'Mr.G.Ramadoss',
    role: 'Graphic Designer & Video Editor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/06/image-8.png',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
];

export const studentLeads: TeamMember[] = [
  {
    id: 's1',
    name: 'Jagathish S',
    role: 'President (3rd Year IT)',
    imageUrl: 'https://media.licdn.com/dms/image/D4E03AQHyXEH0D_lDHA/profile-displayphoto-shrink_800_800/0/1749547447957?e=1763011200&v=beta&t=7l3zXl9uS0KzLz3b8w6k2h3g4j5d6e7f8g9h0i1j',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 's2',
    name: 'Manivel N',
    role: 'Vice President (4th Year BME)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQGV-r1ulka_-g/profile-displayphoto-shrink_800_800/0/1721476310355?e=1763011200&v=beta&t=R9bVzXyW8pZqE7n4m5j6k3h2g1f0e9d8c7b6a5',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 's3',
    name: 'Raghul M',
    role: 'Lead, Maintenance Team (3rd Year AIDS)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQHdpmzm785Y6w/profile-displayphoto-shrink_800_800/0/1760348910438?e=1763011200&v=beta&t=s4f3g2h1j0k9l8m7n6b5v4c3x2z1y0',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 's4',
    name: 'Muthu Raj',
    role: 'Lead, Outreach & Public (3rd Year IT)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQGJ7v9-OgBPIw/profile-displayphoto-shrink_800_800/0/1748014486960?e=1763011200&v=beta&t=fl-Ub8iTzzHo6WUYfLTdv7y1hocbUbRgIMfW_MOGDTo',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
   {
    id: 's5',
    name: 'Farheena',
    role: 'Treasurer (3rd Year EEE)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQFigffZ98HhiA/profile-displayphoto-shrink_800_800/0/1760369518775?e=1763011200&v=beta&t=n2m3l4k5j6h7g8f9e0d1c2b3a4',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
  {
    id: 's6',
    name: 'Allen Samje',
    role: 'Media Team Head (4th Year ECE)',
    imageUrl: allenSamjeImage?.imageUrl || 'https://picsum.photos/seed/lead6/300/300',
    socials: {
      instagram: '#',
      youtube: '#',
      email: '#',
    },
  },
];

export const teamMembers = {
  'IoT & Robotics': ['Aarav Singh', 'Diya Mehta', 'Kabir Joshi', 'Ishaan Patel', 'Aditi Rao'],
  'Electric Vehicles': ['Advait Nair', 'Saanvi Gupta', 'Vivaan Reddy', 'Parth Sharma', 'Kyra Jain'],
  '3D Printing & Fabrication': ['Myra Das', 'Arjun Malhotra', 'Zara Baig', 'Rhea Chopra', 'Krish Kumar'],
  'Software & AI': ['Aryan Mehra', 'Kiara Singh', 'Zain Ahmed', 'Anika Reddy', 'Dev Shah'],
};

export const websiteAdministrator: TeamMember = {
  id: 'admin-1',
  name: 'Manivel N',
  role: 'Website Administrator',
  imageUrl: 'https://media.licdn.com/dms/image/D5603AQGV-r1ulka_-g/profile-displayphoto-shrink_800_800/0/1721476310355?e=1763011200&v=beta&t=R9bVzXyW8pZqE7n4m5j6k3h2g1f0e9d8c7b6a5',
  socials: {
    linkedin: 'https://www.linkedin.com/in/manivel-n-b36250286/',
    github: 'https://github.com/manivel-n-bme',
    instagram: 'https://www.instagram.com/trichy_paiyan__007?utm_source=qr&igsh=c3JqdjdmbWM5ZW5o',
    youtube: '#',
    email: 'mailto:abinamani123@gmail.com',
    whatsapp: 'https://wa.me/7868991550',
  },
};

    

    
