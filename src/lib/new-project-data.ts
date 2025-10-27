import type { ShowcaseProject } from './types';

export const newShowcaseProjects: ShowcaseProject[] = [
  {
    id: 'safe-step-wearables',
    title: 'SAFE STEP WEARABLES',
    description: 'A fall detection device using an ESP32 and MPU6050 tracks movement to detect falls and sends real-time alerts via the Blynk IoT platform.',
    longDescription: 'To design and implement a smart wearable system that detects falls in elderly individuals using motion sensors and sends immediate alerts to caregivers via mobile notifications. It can be worn on the waist, belt, or as a pendant.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fsafe-step.jpg?alt=media&token=c8a7b5e5-3b91-45d6-8433-478f7318c47f',
    technologies: ['ESP32', 'MPU6050', 'Blynk IoT', 'Wearable Tech'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1630910561339-4e22c7150093?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'smart-pillows',
    title: 'SMART PILLOWS',
    description: 'A smart pillow using a Peltier module and ESP32 automatically heats or cools based on sensed temperature, with a real-time temperature display.',
    longDescription: 'A smart pillow using a TEC1-12706 Peltier module and ESP32 adjusts its temperature (cooling/heating) based on user preference or body/ambient temperature. It features relay-controlled polarity, MOSFET power management, DC fan cooling, and is battery-powered and compact.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fsmart-pillow.jpg?alt=media&token=5493b8c6-a6d1-410a-8c90-1c9f49e49a88',
    technologies: ['ESP32', 'Peltier Module', 'MOSFET', 'IoT'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1623582854588-d60de57fa33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'ocean-guardian',
    title: 'OCEAN GUARDIAN',
    description: 'An autonomous floating robot that collects surface waste using a conveyor or skimmer and monitors water quality in real-time.',
    longDescription: 'To design and deploy an autonomous, robotic system that detects and collects waste like plastic from water bodies, while continuously monitoring water quality parameters to help restore aquatic ecosystems.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Focean-guardian.jpg?alt=media&token=86e24686-2a67-422a-89a1-432d56a237f8',
    technologies: ['Robotics', 'Water Quality Sensors', 'IoT', 'Automation'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1701615004837-40d8573b6652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'auto-speed-controller',
    title: 'AUTO SPEED CONTROLLER BASED ON RF',
    description: 'An onboard system that automatically adjusts the vehicle\'s speed to match limits received from roadside RF transmitters.',
    longDescription: 'To develop an automated, real-time speed control system that wirelessly communicates speed limits from roadside infrastructure to vehicles, enabling automatic speed adjustment and enhancing road safety.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fspeed-controller.jpg?alt=media&token=8f810c9c-5e4a-4d2b-9273-07b99a6b6c2c',
    technologies: ['RF Communication', 'Vehicle Control', 'Embedded Systems'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1630910561339-4e22c7150093?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'ecotherm',
    title: 'ECOTHERM',
    description: 'A portable system that uses thermoelectric generator (TEG) modules to convert waste heat from various sources into usable electricity.',
    longDescription: 'A system using thermoelectric generator (TEG) modules to convert waste heat from sources like stoves, compressors, and exhausts into useful electricity, reducing energy loss and environmental impact.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fecotherm.jpg?alt=media&token=1d743a69-6518-498c-945f-3317c91e1d0f',
    technologies: ['Thermoelectric Generator', 'Energy Harvesting', 'DC-DC Boost Converter'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1623582854588-d60de57fa33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'iv-drips-monitor',
    title: 'IV DRIPS MONITOR',
    description: 'A real-time IV monitoring system that uses a non-contact sensor to detect low fluid levels and alerts hospital staff.',
    longDescription: 'To create a real-time IV monitoring system that automates the process and alerts hospital staff when fluid levels are low. This helps nurses manage multiple patients efficiently and ensures timely refilling of IV drips.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fiv-monitor.jpg?alt=media&token=5a7a7b8e-9a7c-473d-80f0-82d2c1c6e1e8',
    technologies: ['Arduino', 'Non-contact Sensor', 'Medical Devices', 'IoT'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1701615004837-40d8573b6652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'freestyle-keyboard',
    title: 'FREE STYLE KEYBOARD',
    description: 'A modular, customizable keyboard with key remapping, touch controls, LED backlighting, and multi-platform connectivity.',
    longDescription: 'To develop a customizable, smart keyboard with programmable keys, an ergonomic design, and interactive features to enhance typing, gaming, and accessibility. It features key remapping, ergonomic design, and more.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Ffreestyle-keyboard.jpg?alt=media&token=4044a675-9922-4467-9150-13e54b68e986',
    technologies: ['Custom Keyboard', 'Ergonomic Design', 'LED Backlighting', 'Microcontroller'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1630910561339-4e22c7150093?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'smart-street-light',
    title: 'SMART STREET LIGHT',
    description: 'An energy-efficient smart street light system that turns ON/OFF based on environmental light and motion detection using LDR and PIR sensors.',
    longDescription: 'To design and implement an energy-efficient smart street lighting system that automatically turns ON/OFF based on environmental light levels and motion detection, conserving electricity and increasing safety. It turns lights ON at night only when movement is detected.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fsmart-light.jpg?alt=media&token=3b8a3e74-0f2c-4712-a1b4-74d32a4e2197',
    technologies: ['Arduino', 'LDR Sensor', 'PIR Sensor', 'Smart City'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1623582854588-d60de57fa33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
  {
    id: 'anti-theft-vehicle',
    title: 'ANTI THEFT VEHICLE',
    description: 'Named VEHIGUARD, this IoT-based vehicle safety system for bikes features GPS tracking, tilt detection, and real-time alerts.',
    longDescription: 'To design an integrated vehicle monitoring and emergency response system for two-wheelers that enhances real-time safety, location tracking, and emergency alerts using GPS, tilt, and ERD sensors. It has a mobile/web interface for monitoring.',
    imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-9111926019-d35bb.appspot.com/o/placeholders%2Fanti-theft.jpg?alt=media&token=6a9f4d1e-8e5c-4d3a-8b8e-5b12361b17a1',
    technologies: ['GPS', 'IoT', 'Vehicle Security', 'Mobile App'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1701615004837-40d8573b6652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
];
