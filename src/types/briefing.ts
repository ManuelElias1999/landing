// Service types for briefing flow
export type ServiceType = 
  | 'ai-automations'
  | 'ai-data-analysis' 
  | 'ai-conversational-agents'
  | 'ai-agents'
  | 'ai-operations-optimizations'
  | 'web3-solutions'

// Form data interfaces
export interface PersonalInfo {
  fullName: string
  email: string
  phone?: string
  company: string
  jobTitle: string
}

export interface CompanyInfo {
  industry: string
  employeeCount: string
  techStack: string
}

export interface OutcomePriority {
  outcome: string
  priority: number
}

export interface SolutionNeeds {
  challenges: string[]
  outcomes: OutcomePriority[]
  timeline: string
  budgetRange?: string
}

export interface CurrentUsage {
  existingTools: string
  previousAttempts: boolean
  attemptDetails?: string
  technicalTeam: string
}

export interface BriefingMetadata {
  serviceType: string
  startedAt: Date
  completedAt?: Date
  lastUpdated?: Date
  source: string
}

export interface BriefingFormData {
  personalInfo: PersonalInfo
  companyInfo: CompanyInfo
  solutionNeeds: SolutionNeeds
  currentUsage: CurrentUsage
  metadata: BriefingMetadata
}

// Validation interfaces
export interface ValidationRule {
  required?: boolean
  pattern?: RegExp
  minLength?: number
  maxLength?: number
  custom?: (value: any) => boolean | string
}

export interface ValidationRules {
  [fieldName: string]: ValidationRule
}

export interface ValidationError {
  field: string
  type: 'required' | 'format' | 'length' | 'custom'
  message: string
  severity: 'error' | 'warning'
}

// Service configuration interfaces
export interface Challenge {
  id: string
  label: string
  description?: string
}

export interface Outcome {
  id: string
  label: string
  description?: string
}

export interface ServiceQuestion {
  id: string
  type: 'text' | 'select' | 'multiselect' | 'textarea' | 'radio'
  label: string
  placeholder?: string
  options?: Array<{ value: string; label: string }>
  validation?: ValidationRule
}

export interface InsightTemplate {
  title: string
  content: string
  type: 'recommendation' | 'timeline' | 'benefit' | 'next-step'
}

export interface ServiceConfiguration {
  id: ServiceType
  name: string
  displayName: string
  color: string
  icon: string
  challenges: Challenge[]
  outcomes: Outcome[]
  questions: ServiceQuestion[]
  insights: InsightTemplate[]
  successCriteria: string[]
}

// Summary interfaces
export interface ClientOverview {
  name: string
  company: string
  industry: string
  size: string
}

export interface ChallengeAnalysis {
  primaryChallenges: string[]
  impactAssessment: string
  urgencyLevel: 'low' | 'medium' | 'high'
}

export interface SolutionRecommendations {
  primarySolutions: string[]
  implementationApproach: string
  estimatedTimeline: string
  expectedBenefits: string[]
}

export interface NextSteps {
  meetingType: string
  preparationItems: string[]
  discussionTopics: string[]
}

export interface BriefingSummary {
  clientOverview: ClientOverview
  challengeAnalysis: ChallengeAnalysis
  solutionRecommendations: SolutionRecommendations
  nextSteps: NextSteps
}

// Auto-save and session management interfaces
export interface SavedSession {
  id: string
  serviceType: ServiceType
  formData: BriefingFormData
  lastSaved: Date
  currentStep: number
  isCompleted: boolean
  expiresAt: Date
}

// Meeting scheduling interfaces (placeholder for future Calendly integration)
export interface MeetingSlot {
  date: string
  time: string
  duration: number
  type: '30min' | '60min'
}

export interface ScheduledMeeting {
  id: string
  serviceType: ServiceType
  clientInfo: PersonalInfo
  slot: MeetingSlot
  briefingSummary: BriefingSummary
  scheduledAt: Date
  status: 'scheduled' | 'confirmed' | 'cancelled'
}