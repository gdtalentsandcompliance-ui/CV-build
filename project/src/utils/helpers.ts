import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ResumeData, User } from '../types';

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format date for form inputs (YYYY-MM-DD)
 */
export function formatDateForInput(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toISOString().split('T')[0];
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Validate password strength
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('At least 8 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('One uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('One lowercase letter');
  }
  if (!/\d/.test(password)) {
    errors.push('One number');
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('One special character');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Calculate resume completeness percentage
 */
export function calculateResumeCompleteness(data: ResumeData): number {
  let completedFields = 0;
  let totalFields = 0;

  // Personal info (weight: 30%)
  const personalFields = ['fullName', 'email', 'phone', 'location', 'summary'];
  personalFields.forEach(field => {
    totalFields++;
    if (data.personalInfo[field as keyof typeof data.personalInfo]) {
      completedFields++;
    }
  });

  // Experience (weight: 40%)
  totalFields += 2;
  if (data.experience.length > 0) {
    completedFields += 2;
  }

  // Education (weight: 20%)
  totalFields += 1;
  if (data.education.length > 0) {
    completedFields += 1;
  }

  // Skills (weight: 10%)
  totalFields += 1;
  if (data.skills.length > 0) {
    completedFields += 1;
  }

  return Math.round((completedFields / totalFields) * 100);
}

/**
 * Get user's available templates based on subscription
 */
export function getAvailableTemplates(user: User, totalTemplates: number): {
  free: number;
  premium: number;
  canAccessAll: boolean;
} {
  if (user.subscription === 'premium') {
    return {
      free: 5,
      premium: 10,
      canAccessAll: true,
    };
  }

  return {
    free: 5,
    premium: 0,
    canAccessAll: false,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
}

/**
 * Validate file type and size
 */
export function validateFile(
  file: File,
  allowedTypes: string[],
  maxSize: number = 5 * 1024 * 1024 // 5MB default
): { isValid: boolean; error?: string } {
  // Check file type
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!allowedTypes.includes(fileExtension)) {
    return {
      isValid: false,
      error: `File type not supported. Allowed types: ${allowedTypes.join(', ')}`,
    };
  }

  // Check file size
  if (file.size > maxSize) {
    return {
      isValid: false,
      error: `File size too large. Maximum size: ${Math.round(maxSize / 1024 / 1024)}MB`,
    };
  }

  return { isValid: true };
}