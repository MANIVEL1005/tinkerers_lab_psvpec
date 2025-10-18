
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
    title: 'Hands on practice',
    description: 'A hands-on workshop was conducted for school students to explore 3D printing and laser cutting technologies.',
    date: '2025-11-10',
    type: 'upcoming',
  },
  {
    id: '2',
    title: 'Tinker Tech',
    description: 'Tinker Tech is a hands-on training session on 3D printing technology, explaining the working of 3D machines and guiding students on design-to-print fabrication. Training 24/11/25',
    date: '2025-11-24',
    type: 'upcoming',
  },
  {
    id: '3',
    title: 'One Day Workshop on 3D Printing for School Students',
    description: 'An introductory workshop for school students on the basics of 3D printing and design.',
    date: '2025-10-11',
    type: 'past',
  },
  {
    id: '4',
    title: 'Lab Inauguration Day',
    description: 'The official opening ceremony of the PSVPEC Tinkerers Hub.',
    date: '2025-08-31',
    type: 'past',
  },
];

export const workshops: Workshop[] = [
  {
    id: '1',
    title: '3D Printing Essentials',
    description: 'Learn the basics of 3D modeling with Fusion 360 and how to operate our 3D printers.',
    category: 'Fabrication',
    instructor: 'Dr.X.Mercilin Raajini M.E.,Ph.D.',
  },
  {
    id: '2',
    title: 'Arduino & IoT Fundamentals',
    description: 'Get started with the world of IoT using Arduino boards and various sensors.',
    category: 'Electronics',
    instructor: 'Dr.T.Surulivel rajan',
  },
  {
    id: '3',
    title: 'Intro to React & Firebase',
    description: 'Build your first web application with React and connect it to a real-time database.',
    category: 'Software',
    instructor: 'Mr.P.Vijayaraghavan',
  },
  {
    id: '4',
    title: 'PCB Design and Milling',
    description: 'Design your own custom circuit boards using KiCad and mill them in the lab.',
    category: 'Electronics',
    instructor: 'Mr.G.Ramadoss',
  },
];

export const facultyMentors: TeamMember[] = [
  {
    id: 'f1',
    name: 'Dr.X.Mercilin Raajini M.E.,Ph.D.',
    role: 'Professor/ECE Department',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/06/image-4.png',
    socials: {},
  },
  {
    id: 'f2',
    name: 'Dr.T.Surulivel rajan',
    role: 'Associate Professor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/07/image-10.png',
    socials: {},
  },
  {
    id: 'f3',
    name: 'Mr.P.Vijayaraghavan',
    role: 'Assistant Professor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/07/image-13.png',
    socials: {},
  },
  {
    id: 'f4',
    name: 'Mr.G.Ramadoss',
    role: 'Graphic Designer & Video Editor',
    imageUrl: 'https://psvpec.in/wp-content/uploads/2025/06/image-8.png',
    socials: {},
  },
];

export const studentLeads: TeamMember[] = [
  {
    id: 's1',
    name: 'Jagathish S',
    role: 'President (3rd Year IT)',
    imageUrl: 'https://media.licdn.com/dms/image/D4E03AQHyXEH0D_lDHA/profile-displayphoto-shrink_800_800/0/1749547447957?e=1763011200&v=beta&t=7l3zXl9uS0KzLz3b8w6k2h3g4j5d6e7f8g9h0i1j',
    socials: {},
  },
  {
    id: 's2',
    name: 'Manivel N',
    role: 'Vice President (4th Year BME)',
    imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQGV-r1ulka_-g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1721476310355?e=1762387200&v=beta&t=BPy-q6d3Vf5EVkxldrgqjJ-0I3cZf_d1cOLGoPo7Zrg',
    socials: {},
  },
  {
    id: 's3',
    name: 'Raghul M',
    role: 'Lead, Maintenance Team (3rd Year AIDS)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQHdpmzm785Y6w/profile-displayphoto-shrink_800_800/0/1760348910438?e=1763011200&v=beta&t=s4f3g2h1j0k9l8m7n6b5v4c3x2z1y0',
    socials: {},
  },
  {
    id: 's4',
    name: 'Muthu Raj',
    role: 'Lead, Outreach & Public (3rd Year IT)',
    imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQGJ7v9-OgBPIw/profile-displayphoto-shrink_800_800/B56Zb9yE3tHwAc-/0/1748014486960?e=1762387200&v=beta&t=fl-Ub8iTzzHo6WUYfLTdv7y1hocbUbRgIMfW_MOGDTo',
    socials: {},
  },
   {
    id: 's5',
    name: 'Farheena',
    role: 'Treasurer (3rd Year EEE)',
    imageUrl: 'https://media.licdn.com/dms/image/D5603AQFigffZ98HhiA/profile-displayphoto-shrink_800_800/0/1760369518775?e=1763011200&v=beta&t=n2m3l4k5j6h7g8f9e0d1c2b3a4',
    socials: {},
  },
  {
    id: 's6',
    name: 'Allen Samje',
    role: 'Media Team Head (4th Year ECE)',
    imageUrl: allenSamjeImage?.imageUrl || 'https://picsum.photos/seed/lead6/300/300',
    socials: {},
  },
];

export const teamMembers = {
  'Maintenance Team': ['Karthick', 'Rebinresh', 'Joshsagaraj', 'Varshan', 'Padmasri'],
  'Technical Team': ['Srinathsharma', 'Aashika', 'Dinesh', 'Govind', 'Sathiyamoorthi'],
  'Outreach and Public Relation': ['Sampath', 'Durkeshwaran', 'Rahasandhiya', 'Sara', 'Sudhesimithran'],
  'Media Team': ['Deepak', 'Sarguru', 'Adithya', 'Dharshinishankar', 'Rebinresh'],
};

export const websiteAdministrator: TeamMember = {
  id: 'admin-1',
  name: 'Manivel N',
  role: 'Website Administrator',
  imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQGV-r1ulka_-g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1721476310355?e=1762387200&v=beta&t=BPy-qGv-r1ulka_-g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1721476310355?e=1762387200&v=beta&t=BPy-q6d3Vf5EVkxldrgqjJ-0I3cZf_d1cOLGoPo7Zrg',
  socials: {
    linkedin: 'https://www.linkedin.com/in/manivel-n-b36250286/',
    github: 'https://github.com/manivel-n-bme',
    instagram: 'https://www.instagram.com/trichy_paiyan__007?utm_source=qr&igsh=c3JqdjdmbWM5ZW5o',
    youtube: '#',
    email: 'mailto:abinamani123@gmail.com',
    whatsapp: 'https://wa.me/7868991550',
  },
};

    