/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EducationItem, SkillItem, CertificationItem, ActivityItem, LearningProjectItem, AboutMeDetail } from './types';

export const PERSONAL_INFO = {
  name: "Amrutha Bethu",
  title: "Student, Google Student Ambassador & Intern at Future Intern",
  bio: "Currently pursuing B.Tech in Electronics and Communication Engineering at Sri Vasavi Engineering College. Active Google Student Ambassador and intern at Future Intern.",
  location: "Tadepalligudem, Andhra Pradesh",
  email: "amruthabethu9@gmail.com",
  phone: "+91 96039 73777",
  avatar: "",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
};

export const ABOUT_ME: AboutMeDetail = {
  dob: "22-01-2007",
  nationality: "Indian",
  languages: ["Telugu", "English", "Hindi"]
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: "Sri Vasavi Engineering College",
    degree: "B.Tech [ECE] - 2nd year",
    period: "currently pursuing",
    performance: "7.1 SGPA",
    details: "Focusing on Electronics & Communication Engineering while exploring core engineering concepts, modern web structures, and automation technology."
  }
];

export const SKILLS_LIST: SkillItem[] = [
  // Programming
  { name: "C Language", category: "programming", icon: "Code2" },
  { name: "Python", category: "programming", icon: "Terminal" },
  
  // Tools
  { name: "VS Code", category: "tools", icon: "Cpu" },
  { name: "Canva", category: "tools", icon: "Palette" },
  { name: "MS Word", category: "tools", icon: "FileText" },
  { name: "Excel", category: "tools", icon: "Table" }
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  { name: "Tata Gen AI Powered Data Analytics Job Simulation", issuer: "Forage" },
  { name: "Microsoft Learn Achievements (27 Badges & 10 Trophies)", issuer: "Microsoft" }
];

export const CURRENT_LEARNING: LearningProjectItem[] = [
  {
    title: "Campus Connect Website",
    description: "Developing a collaborative community website aimed at improving student communication, resource sharing, and campus connectivity.",
    status: "active",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "React"]
  },
  {
    title: "Pick and Place Robotic Arm",
    description: "Designed and constructed a functional mechatronics robotic arm using servo motors and microcontrollers to automate object sorting and positioning.",
    status: "active",
    tech: ["Arduino", "Servo Motors", "C++", "Robotics", "ECE"]
  }
];

export const ACTIVITIES_LIST: ActivityItem[] = [
  { text: "Participated in high-level technical symposiums & design sprint events", type: "event" },
  { text: "Active volunteer coordinating student activities and technical assemblies", type: "volunteer" }
];

export const STRENGTHS_LIST: string[] = [
  "Quick learner",
  "Problem solving mindset",
  "Adaptability",
  "Team collaboration"
];

export const INTERESTS_LIST: string[] = [
  "Content creation",
  "Painting"
];
