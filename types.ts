import { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string; // Emoji or specific icon name
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  color: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  date: string;
  description: string;
  icon: LucideIcon;
}

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}