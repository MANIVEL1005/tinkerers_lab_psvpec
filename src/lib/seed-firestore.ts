
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query } from 'firebase/firestore';
import { firebaseConfig } from '../firebase/config';
import { PlaceHolderImages } from './placeholder-images';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const projects = [
  {
    title: "SAFE STEP WEARABLES",
    description: "A fall detection device using an ESP32 and MPU6050 tracks movement to detect falls through a sudden drop, impact, and stillness. It sends real-time alerts via the Blynk IoT platform.",
    longDescription: "The objective is to design and implement a smart wearable system that detects falls in elderly individuals using motion sensors and sends immediate alerts to caregivers via mobile notifications. The device can be worn on the waist, belt, or as a pendant.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'safe-step-wearables')?.imageUrl,
    technologies: ["Elderly Care", "Patient Monitoring", "Worker Safety", "ESP32", "MPU6050"],
    author: {
      name: "Project Team A",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-1')?.imageUrl,
    }
  },
  {
    title: "SMART PILLOWS",
    description: "A smart pillow using a TEC1-12706 Peltier module and ESP32 automatically heats or cools based on sensed temperature. It features relay-controlled polarity, MOSFET power management, and a real-time temperature display.",
    longDescription: "A smart pillow using a TEC1-12706 Peltier module and ESP32 adjusts its temperature (cooling/heating) based on user preference or body/ambient temperature, with the real-time temperature shown on an LED display. The device is battery-powered and compact.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'smart-pillows')?.imageUrl,
    technologies: ["Smart Sleep Accessories", "Medical Comfort Aids", "Personalized Climate Control", "Peltier Module", "ESP32"],
     author: {
      name: "Project Team B",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-2')?.imageUrl,
    }
  },
  {
    title: "OCEAN GUARDIAN",
    description: "An autonomous floating robot that collects surface waste using a conveyor or skimmer. It also monitors water quality in real-time for continuous, eco-friendly cleaning.",
    longDescription: "The objective is to design and deploy an autonomous, robotic system that detects and collects waste like plastic from water bodies, while continuously monitoring water quality parameters to help restore aquatic ecosystems.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'ocean-guardian')?.imageUrl,
    technologies: ["Environmental Tech", "Robotics", "Water Quality Monitoring", "IoT"],
     author: {
      name: "Project Team C",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-3')?.imageUrl,
    }
  },
  {
    title: "AUTO SPEED CONTROLLER BASED ON RF",
    description: "Roadside transmitters send speed limits to vehicles, and the onboard system automatically adjusts the vehicle's speed to match the received limit.",
    longDescription: "The project aims to develop an automated, real-time speed control system that wirelessly communicates speed limits from roadside infrastructure to vehicles, enabling automatic speed adjustment and enhancing road safety.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'auto-speed-controller')?.imageUrl,
    technologies: ["Smart Cities", "Public Transport", "Automotive", "RF Communication"],
    author: {
      name: "Project Team D",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-1')?.imageUrl,
    }
  },
  {
    title: "ECOTHERM",
    description: "ECOTHERM is a portable system that uses TEG modules to convert waste heat from machines and fires into usable electricity, helping to save energy and reduce environmental impact.",
    longDescription: "This system uses thermoelectric generator (TEG) modules to convert waste heat from sources like stoves, compressors, and exhausts into useful electricity, reducing energy loss.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'ecotherm')?.imageUrl,
    technologies: ["Energy Harvesting", "Industrial Machinery", "Emergency Power", "TEG"],
    author: {
      name: "Project Team E",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-2')?.imageUrl,
    }
  },
  {
    title: "IV DRIPS MONITOR",
    description: "The system uses a non-contact sensor to detect low fluid levels in IV bottles. It alerts medical staff in real-time without touching the liquid.",
    longDescription: "The objective is to create a real-time IV monitoring system that automates the process and alerts hospital staff when fluid levels are low. This helps nurses manage multiple patients efficiently and ensures timely refilling of IV drips.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'iv-drips-monitor')?.imageUrl,
    technologies: ["Healthcare", "Hospitals", "Patient Care", "IoT", "Sensors"],
     author: {
      name: "Project Team F",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-3')?.imageUrl,
    }
  },
  {
    title: "FREE STYLE KEYBOARD",
    description: "The Freestyle Keyboard is a modular, customizable keyboard. It features key remapping, ergonomic design, touch controls, LED backlighting, and multi-platform connectivity.",
    longDescription: "The objective is to develop a customizable, smart keyboard with programmable keys, an ergonomic design, and interactive features to enhance typing, gaming, and accessibility.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'freestyle-keyboard')?.imageUrl,
    technologies: ["Gaming", "Multimedia Editing", "Programming", "Custom Hardware"],
     author: {
      name: "Project Team G",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-1')?.imageUrl,
    }
  },
  {
    title: "SMART STREET LIGHT",
    description: "The system uses LDR and PIR sensors to automatically control lighting. It turns lights ON at night only when movement is detected.",
    longDescription: "The project aims to design and implement an energy-efficient smart street lighting system that automatically turns ON/OFF based on environmental light levels and motion detection, conserving electricity and increasing safety.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'smart-street-light')?.imageUrl,
    technologies: ["Smart Cities", "Urban Lighting", "Energy Conservation", "LDR", "PIR"],
     author: {
      name: "Project Team H",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-2')?.imageUrl,
    }
  },
  {
    title: "ANTI THEFT VEHICLE (VEHIGUARD)",
    description: "Named VEHIGUARD, this is an IoT-based vehicle safety system for bikes. It features GPS tracking, tilt detection, real-time alerts, and a mobile/web interface for monitoring and emergency communication.",
    longDescription: "This project's objective is to design an integrated vehicle monitoring and emergency response system for two-wheelers that enhances real-time safety, location tracking, and emergency alerts using GPS, tilt, and ERD sensors.",
    imageUrl: PlaceHolderImages.find(p => p.id === 'anti-theft-vehicle')?.imageUrl,
    technologies: ["Vehicle Security", "Emergency Response", "Theft Prevention", "GPS", "IoT"],
     author: {
      name: "Project Team I",
      avatarUrl: PlaceHolderImages.find(p => p.id === 'author-avatar-3')?.imageUrl,
    }
  }
];

const seedDatabase = async () => {
  console.log('Starting to seed database...');
  const projectsCollection = collection(db, 'showcaseProjects');

  // Check if projects already exist to avoid duplicates
  const q = query(projectsCollection);
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
      console.log('Database already contains projects. Aborting seed.');
      // Compare existing projects with new projects
      const existingTitles = new Set(querySnapshot.docs.map(doc => doc.data().title));
      const newProjects = projects.filter(p => !existingTitles.has(p.title));

      if (newProjects.length === 0) {
        console.log('All projects from the seed file already exist in the database.');
        return;
      }

      console.log(`Adding ${newProjects.length} new projects to the database.`);
      for (const project of newProjects) {
        try {
          // @ts-ignore
          const docRef = await addDoc(projectsCollection, project);
          console.log(`  -> Added project "${project.title}" with ID: ${docRef.id}`);
        } catch (e) {
          console.error(`  -> Error adding project "${project.title}": `, e);
        }
      }

  } else {
    // If collection is empty, add all projects
    console.log('No existing projects found. Seeding all projects.');
    for (const project of projects) {
        try {
        // @ts-ignore
        const docRef = await addDoc(projectsCollection, project);
        console.log(`  -> Added project "${project.title}" with ID: ${docRef.id}`);
        } catch (e) {
        console.error(`  -> Error adding project "${project.title}": `, e);
        }
    }
  }

  console.log('Database seeding finished.');
  // The script will hang if we don't exit explicitly
  process.exit(0);
};

seedDatabase().catch(e => {
  console.error('An unexpected error occurred during seeding:', e);
  process.exit(1);
});
