/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  performance: string; // e.g. "7.1 sgpa", "88%", "90%"
  details?: string;
}

export interface SkillItem {
  name: string;
  category: 'programming' | 'tools';
  icon: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface ActivityItem {
  text: string;
  type: 'event' | 'volunteer';
}

export interface LearningProjectItem {
  title: string;
  description: string;
  status: 'active' | 'completed' | 'exploring';
  tech?: string[];
}

export interface AboutMeDetail {
  dob: string;
  nationality: string;
  languages: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
}
