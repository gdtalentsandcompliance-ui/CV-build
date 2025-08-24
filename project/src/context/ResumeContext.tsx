import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Resume, ResumeData, Template } from '../types';
import { generateId } from '../utils/helpers';

interface ResumeContextType {
  currentResume: Resume | null;
  resumes: Resume[];
  templates: Template[];
  selectedTemplate: Template | null;
  createResume: (title: string, templateId: string) => Resume;
  updateResume: (resumeId: string, data: Partial<ResumeData>) => void;
  deleteResume: (resumeId: string) => void;
  setCurrentResume: (resume: Resume | null) => void;
  setSelectedTemplate: (template: Template | null) => void;
  loading: boolean;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

// Mock templates data
const mockTemplates: Template[] = [
  {
    id: 'template-1',
    name: 'Professional Classic',
    category: 'free',
    previewImage: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Clean and professional design perfect for corporate roles',
    tags: ['professional', 'corporate', 'clean'],
    popularity: 95,
  },
  {
    id: 'template-2',
    name: 'Creative Modern',
    category: 'free',
    previewImage: 'https://images.pexels.com/photos/7688338/pexels-photo-7688338.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Modern design with creative elements for design roles',
    tags: ['creative', 'modern', 'colorful'],
    popularity: 87,
  },
  {
    id: 'template-3',
    name: 'Minimalist Clean',
    category: 'free',
    previewImage: 'https://images.pexels.com/photos/7688347/pexels-photo-7688347.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Minimalist design focusing on content clarity',
    tags: ['minimalist', 'simple', 'elegant'],
    popularity: 92,
  },
  {
    id: 'template-4',
    name: 'Tech Focus',
    category: 'free',
    previewImage: 'https://images.pexels.com/photos/7688348/pexels-photo-7688348.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Perfect for software developers and tech professionals',
    tags: ['tech', 'developer', 'skills'],
    popularity: 89,
  },
  {
    id: 'template-5',
    name: 'Executive Elite',
    category: 'free',
    previewImage: 'https://images.pexels.com/photos/7688349/pexels-photo-7688349.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Sophisticated design for senior executives',
    tags: ['executive', 'premium', 'sophisticated'],
    popularity: 94,
  },
  // Premium templates
  {
    id: 'template-6',
    name: 'Premium Gradient',
    category: 'premium',
    previewImage: 'https://images.pexels.com/photos/7688350/pexels-photo-7688350.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'Premium template with beautiful gradient design',
    tags: ['premium', 'gradient', 'modern'],
    popularity: 96,
  },
  {
    id: 'template-7',
    name: 'Premium Corporate',
    category: 'premium',
    previewImage: 'https://images.pexels.com/photos/7688351/pexels-photo-7688351.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
    description: 'High-end corporate design with premium features',
    tags: ['premium', 'corporate', 'luxury'],
    popularity: 93,
  },
];

const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
};

interface ResumeProviderProps {
  children: ReactNode;
}

export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [templates] = useState<Template[]>(mockTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(false);

  const createResume = (title: string, templateId: string): Resume => {
    const newResume: Resume = {
      id: generateId(),
      userId: 'current-user', // Replace with actual user ID
      title,
      templateId,
      data: defaultResumeData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setResumes(prev => [...prev, newResume]);
    setCurrentResume(newResume);
    return newResume;
  };

  const updateResume = (resumeId: string, data: Partial<ResumeData>) => {
    setResumes(prev =>
      prev.map(resume =>
        resume.id === resumeId
          ? { ...resume, data: { ...resume.data, ...data }, updatedAt: new Date() }
          : resume
      )
    );

    if (currentResume && currentResume.id === resumeId) {
      setCurrentResume(prev =>
        prev ? { ...prev, data: { ...prev.data, ...data }, updatedAt: new Date() } : null
      );
    }
  };

  const deleteResume = (resumeId: string) => {
    setResumes(prev => prev.filter(resume => resume.id !== resumeId));
    if (currentResume && currentResume.id === resumeId) {
      setCurrentResume(null);
    }
  };

  const value: ResumeContextType = {
    currentResume,
    resumes,
    templates,
    selectedTemplate,
    createResume,
    updateResume,
    deleteResume,
    setCurrentResume,
    setSelectedTemplate,
    loading,
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};