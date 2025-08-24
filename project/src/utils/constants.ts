// Application constants and configuration

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  TEMPLATES: '/templates',
  EDITOR: '/editor',
  MY_RESUMES: '/my-resumes',
  PROFILE: '/profile',
  PAYMENTS: '/payments',
} as const;

export const SUBSCRIPTION_LIMITS = {
  FREE: {
    templates: 5,
    resumes: 3,
    aiRequests: 10,
  },
  PREMIUM: {
    templates: 15,
    resumes: -1, // unlimited
    aiRequests: 100,
  },
} as const;

export const TEMPLATE_PRICING = {
  ADDITIONAL: 1, // $1 per additional template
  PREMIUM_SUBSCRIPTION: 9.99, // Monthly premium subscription
} as const;

export const PASSWORD_RULES = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
} as const;

export const AI_PROMPTS = {
  REWRITE_PROFESSIONAL: "Rewrite this content to sound more professional and polished",
  MAKE_CONCISE: "Shorten this content to be more concise while maintaining key information",
  ENHANCE_IMPACT: "Enhance this content to have more impact and showcase achievements",
  FIX_GRAMMAR: "Fix grammar and improve clarity of this content",
} as const;

export const SUPPORTED_FILE_TYPES = {
  RESUME_UPLOAD: ['.pdf', '.docx', '.doc'],
  PROFILE_IMAGE: ['.jpg', '.jpeg', '.png', '.webp'],
} as const;