import type { TeamMember } from './types';
import { PlaceHolderImages } from './placeholder-images';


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
    imageUrl: 'https://media.licdn.com/dms/image/v2/D4E03AQHyXEH0D_lDHA/profile-displayphoto-shrink_800_800/B4EZdZJ3Q4HsAc-/0/1749547447957?e=1762387200&v=beta&t=Xgj_me5a7ml-tkPNU5fNXSbLRN4md8tsiY4Bat43Njk',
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
    imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQHdpmzm785Y6w/profile-displayphoto-crop_800_800/B56Znc.KxRKEAM-/0/1760348910438?e=1762387200&v=beta&t=fSeqNFb2yFNiqZpDThfxoQvfh1gIGgPaz59xenjc5QU',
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
    imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQFigffZ98HhiA/profile-displayphoto-crop_800_800/B56ZneMvt0I0AI-/0/1760369518775?e=1762387200&v=beta&t=jANz--hk8NX1Avl1LKYSYzykMDomuuwmCn0JgoAXx6Q',
    socials: {},
  },
  {
    id: 's6',
    name: 'Allen Samje',
    role: 'Media Team Head (4th Year ECE)',
    imageUrl: 'https://picsum.photos/seed/lead6/300/300',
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
  imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQGV-r1ulka_-g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1721476310355?e=1762387200&v=beta&t=BPy-q6d3Vf5EVkxldrgqjJ-0I3cZf_d1cOLGoPo7Zrg',
  socials: {
    linkedin: 'https://www.linkedin.com/in/manivel-n-b36250286/',
    github: 'https://github.com/manivel-n-bme',
    instagram: 'https://www.instagram.com/trichy_paiyan__007?utm_source=qr&igsh=c3JqdjdmbWM5ZW5o',
    youtube: '#',
    email: 'mailto:abinamani123@gmail.com',
    whatsapp: 'https://wa.me/7868991550',
  },
};

export const events = [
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

