// Authentication types
export interface LoginCredentials {
  email: string
  password: string
}

export interface SignUpData {
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  createdAt: string
}

export interface AuthResponse {
  user: User
  token: string
  message: string
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message: string
}

export interface ApiError {
  success: false
  error: string
  message: string
  statusCode: number
}

export interface ScheduleCallRequest {
  name: string
  email: string
  company?: string
  message?: string
  preferredTime?: string
}

// Component prop interfaces
export interface CTAProps {
  text: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  loading?: boolean
  disabled?: boolean
  onClick?: () => void
}

export interface SectionProps {
  title?: string
  subtitle?: string
  className?: string
}

export interface AuthButtonsProps {
  showLogin?: boolean
  showSignUp?: boolean
  onLoginClick?: () => void
  onSignUpClick?: () => void
}

// Route configuration types
export interface RouteConfig {
  path: string
  name: string
  component: any
  meta?: {
    requiresAuth?: boolean
    title?: string
  }
}