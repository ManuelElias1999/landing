/**
 * TypeScript interfaces and types for the AI service popup system
 */

/**
 * Interface for external links in popup content
 */
export interface PopupLearnMoreLink {
  text: string
  url: string
}

/**
 * Interface for real-world case study data
 */
export interface PopupRealCase {
  company: string
  description: string
  metrics: string[]
}

/**
 * Interface for complete AI service popup content
 */
export interface AIServicePopupContent {
  title: string
  whyItMatters: string
  statistics: string[]
  realCase: PopupRealCase
  learnMoreLinks: PopupLearnMoreLink[]
  ctaText: string
}

/**
 * Interface for popup translations structure
 */
export interface PopupTranslations {
  aiServices: Record<string, AIServicePopupContent>
}

/**
 * Union type for service IDs used in the application
 */
export type ServiceId = 
  | 'ai-automations' 
  | 'ai-data-analysis' 
  | 'ai-conversational-agents' 
  | 'ai-agents' 
  | 'ai-operations-optimizations' 
  | 'web3-solutions'

/**
 * Union type for popup service IDs (maps to popup content)
 */
export type PopupServiceId = 
  | 'ai-automations' 
  | 'ai-data-analysis' 
  | 'ai-conversational-agents' 
  | 'ai-agents' 
  | 'ai-operations-optimizations' 
  | 'ai-security'

/**
 * Mapping from service IDs to popup service IDs
 * Note: 'web3-solutions' maps to 'ai-security' popup content
 */
export const SERVICE_POPUP_MAPPING: Record<ServiceId, PopupServiceId> = {
  'ai-automations': 'ai-automations',
  'ai-data-analysis': 'ai-data-analysis', 
  'ai-conversational-agents': 'ai-conversational-agents',
  'ai-agents': 'ai-agents',
  'ai-operations-optimizations': 'ai-operations-optimizations',
  'web3-solutions': 'ai-security'
} as const