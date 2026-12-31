import type { LucideIcon } from 'lucide-react'

// Portfolio Data Types

export interface SiteMetadata {
  title: string
  description: string
  keywords: string[]
  url: string
  siteName: string
}

export interface PersonalInfo {
  name: string
  title: string
  heroDescription: string
  aboutDescription: string[]
}

export interface Stat {
  label: string
  value: string
}

export interface Education {
  degree: string
  institution: string
  logo?: string
  url?: string
  graduation: string
  gpa?: string
  description?: string
}

export interface Skill {
  name: string
  category: string
  url?: string
  logo?: string
}

export interface Project {
  id: string
  title: string
  description: string
  shortDescription?: string
  tools: string[]
  features?: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  year?: string
  status?: 'Live' | 'In Development' | ''
}

export interface PersonalDetails {
  languages: string[]
  programs: string[]
  hobbies: string[]
}

export interface VolunteerExperience {
  organization: string
  role: string
  duration: string
  description?: string
}

export interface Certification {
  title: string
  issuer: string
  icon: string
  images: string[]
}

export interface Research {
  type: string
  title: string
  points: string[]
  status: string
}

export interface Contact {
  email: string
  phone?: string
  location: string
  github: string
  linkedin: string
  resume?: string
  cv?: string
}

export interface ContactItem {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  color: string
}
