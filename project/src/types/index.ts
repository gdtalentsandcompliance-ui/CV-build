// Core type definitions for the resume builder application

export interface User {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
  subscription: 'free' | 'premium';
  createdAt: Date;
  googleAuth?: boolean;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  data: ResumeData;
  createdAt: Date;
  updatedAt: Date;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications?: Certification[];
  projects?: Project[];
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  summary: string;
  profileImage?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  location: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'professional' | 'personal';
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expirationDate?: string;
  credentialId?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  startDate: string;
  endDate?: string;
}

export interface Template {
  id: string;
  name: string;
  category: 'free' | 'premium' | 'additional';
  price?: number;
  previewImage: string;
  description: string;
  tags: string[];
  popularity: number;
}

export interface PaymentTransaction {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: 'upi' | 'card' | 'netbanking';
  templateIds?: string[];
  subscriptionType?: 'premium';
  razorpayOrderId: string;
  createdAt: Date;
}

export interface AIPrompt {
  type: 'rewrite' | 'enhance' | 'shorten' | 'professional' | 'creative';
  input: string;
  output: string;
  userId: string;
  createdAt: Date;
}