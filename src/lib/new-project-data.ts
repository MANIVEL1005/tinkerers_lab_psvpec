import type { ShowcaseProject } from './types';

export const newShowcaseProjects: ShowcaseProject[] = [
  {
    id: 'safe-step-wearables',
    title: 'SAFE STEP WEARABLES',
    description: 'A fall detection device using an ESP32 and MPU6050 tracks movement to detect falls and sends real-time alerts via the Blynk IoT platform.',
    longDescription: 'To design and implement a smart wearable system that detects falls in elderly individuals using motion sensors and sends immediate alerts to caregivers via mobile notifications. It can be worn on the waist, belt, or as a pendant.',
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSnosLFErsKVpbuR9fIiqOSu7Ql0u0lfACwkJQEwuKZ6N4G1V6O4asG7zCseg5tUzysjNJXc3L2KuzmhMXtbnK1_cKN62LhVXnAi81-7Rnp0wWlTKgxPINdmEztaya3jlxtirkca8frANC-Vhocq0GALs0Cdg1Hra0e5JyDkqHmQVa7t=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSmLNEl5Cnh_ZuserXftEO-4jmRc8SnYgk-SAZf31xFrzJlELOpE36tqbk1QGwZVli22u4lUI0qp-oht5p453OCOtZjgk9dkF_eCmEutb6VT9AVlmFtcDxO2j-gWc16YEaDjuyf_3oP8CX-DbdQolgdId_-9r84lxPMlyn_vCcALQR1J-w=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSm3Sf-FqlDXUjTjytE0D8fxX3LNGLIirBFYRwbGhSVkn519quOx7lFF1Ll_dNWlnI8asUKkF2PxrbW3ooMGbDrkArU2V7aKIggPXfBDeqQ7FOj2pTFZxSORBo_FPaE1Ni8WjeXmu-jyujbi3YiL1U26KvUU4jxsrmukWXsx8fw9J0gv=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSn1dZlg3XmiV678Pg5UFMYMbiBDtXImUkbVXriUTnhy7B0hHC-EkTx-iVo02DtUFZTIPA3YqHarV6G7trHjXW08Y6P_MBUa-Tq-FBc2mUQcQMur7PPOKYdlFoqGKFBpeqGu4l3yESpcf7VG07qJACmooQzgDoioRyxxtdO3Js0EYKyn4w=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSlrZO_w5_9fKARvkvhQhsiNt9AZLTEaPPiS8mq0rbXI98sWzuggwdWbIL9lNf4xriUKGdcbrCJTfeGsTC59WRuwwYnr2oGeaHC0kx-QVsymdq6AaetvV3YAY5qfqHo6R0_-NDp2QN836UmBdPRf9WfOQQnO071LZsoLkmeonA=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSkPjw2natI1mj-jMJtNT3So8EWCfP5uzWHHFMlrBMB9Ti6VAb2NDqiRuBIZG0F_fFbYVIdAQB2oG1QFXlG6WAK6xWT9AhvhA7ptBFwWmej0vUimY1qGcyGSk8shd01qpG5LPgIBetZvClAcNTr-0oJVuSkLmxiRmJY_52V0R0xtAcRnnA=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSmfZOwyF0cxm8VxvncjooSw9rTMNJkE18m05gUGzHcLv8m3uyQJd2RRCJowZ_8_GQiI_rxyNOTNzQBhlT8-HdcCzn5coWgT6emlTbp9-VjKOl11-OHNMVH9y0NwVWNxn_bPmYgrzMVJSc4KVl4fahfCXs8u46543ejqXlJimEzmtsWHpg=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSn7rm6IiujfQ66CtTHLB4PVN3wTu2SnmrQTRKIgmO2hqhboLOiW7oUqyoyoS6IhZ_SkyNxM1UtvdqAF7c1t-6KXy3ZH97VAlzMfIC0A17JdMlXhXuYWZ78lr2L0DH4UFviAYWbz1prSK2e0_uLS7-t9GTbMZ-JYNN_KprEBcSrB0ZYh2A=s1024-rj',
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
    imageUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSkexUXuMxJXs7Sk-OpKhdVeX8fy7AnHbb9hf2DjWbkpyXJEa5D0ktVfqjr0DR_f7c-zpP9XUI7eBGIhTkNtUmDkqyXljS4RsM3kadEQ4SxLOtYoukNYL5BwuAw1fZKkCnjl9bSz9ax7OlNnI3gFwlQfNd7hewlg5aWAMyGZ2ZDrBvru=s1024-rj',
    technologies: ['GPS', 'IoT', 'Vehicle Security', 'Mobile App'],
    author: {
      name: 'Project Team',
      avatarUrl: 'https://images.unsplash.com/photo-1701615004837-40d8573b6652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzYxNTY4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  },
];
